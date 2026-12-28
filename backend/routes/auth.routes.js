import express from "express";
import rateLimit from "express-rate-limit";

import {
  register,
  login,
  refreshSession,
  getCurrentUser,
  logout,
} from "../controllers/auth.controller.js";
import {
  registerValidation,
  loginValidation,
} from "../validations/auth.validation.js";
import { validate } from "../middlewares/validate.middleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import { adminDashboard } from "../controllers/admin.controller.js";
import authorize from "../middlewares/role.middleware.js";

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many auth attempts. Please try again in 15 minutes.",
  },
});

router.post("/register", authLimiter, registerValidation, validate, register);
router.post("/login", authLimiter, loginValidation, validate, login);
router.post("/refresh", authLimiter, refreshSession);
router.get("/me", authMiddleware, getCurrentUser);
router.post("/logout", authMiddleware, logout);
router.get("/dashboard", authMiddleware, authorize("admin"), adminDashboard);

export default router;
