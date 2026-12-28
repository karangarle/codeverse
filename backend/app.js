import express from "express";
import crypto from "node:crypto";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";

import { env } from "./config/env.js";
import authRoutes from "./routes/auth.routes.js";
import courseRoutes from "./routes/course.routes.js";
import courseTopicRoutes from "./routes/courseTopic.routes.js";
import progressRoutes from "./routes/progress.route.js";
import moduleRoutes from "./routes/module.routes.js";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

// Trust first proxy when deployed (Render, Railway, Nginx)
if (env.isProd) {
  app.set("trust proxy", 1);
}

// Security Headers
app.use(helmet());

// Request ID + minimal structured logging
app.use((req, res, next) => {
  const reqId = req.headers["x-request-id"] || crypto.randomUUID();
  req.id = reqId;
  res.setHeader("X-Request-Id", reqId);
  const start = Date.now();
  res.on("finish", () => {
    if (!env.isProd || res.statusCode >= 400) {
      console.log(
        JSON.stringify({
          level: res.statusCode >= 500 ? "error" : res.statusCode >= 400 ? "warn" : "info",
          reqId,
          method: req.method,
          path: req.originalUrl,
          status: res.statusCode,
          ms: Date.now() - start,
        })
      );
    }
  });
  next();
});

// Env-driven CORS allowlist
app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / curl / health checks with no Origin header
      if (!origin || env.clientUrls.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
  })
);

// Compression & Cookie/Body Parsers
app.use(compression());
app.use(cookieParser());
app.use(express.json({ limit: "2mb" }));

// Global Rate Limiting (1000 requests per 15 minutes per IP)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Root & Health Check Routes
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CodeVerse API Running",
    version: "1.0.0",
  });
});

app.get("/api/v1/health", (req, res) => {
  const dbState = mongoose.connection.readyState; // 1 = connected
  const healthy = dbState === 1;
  res.status(healthy ? 200 : 503).json({
    success: healthy,
    status: healthy ? "ok" : "degraded",
    uptimeSeconds: Math.round(process.uptime()),
    database: healthy ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/courses", courseRoutes);
app.use("/api/v1/course-topics", courseTopicRoutes);
app.use("/api/v1/progress", progressRoutes);
app.use("/api/v1/modules", moduleRoutes);

// 404 Catch-All Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global Error Handler (must be last)
app.use(errorHandler);

export default app;
