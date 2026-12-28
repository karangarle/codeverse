import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
      type: "access",
    },
    env.jwtSecret,
    {
      expiresIn: env.jwtExpiresIn,
    }
  );
};

export const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
      type: "refresh",
    },
    env.jwtSecret,
    {
      expiresIn: env.jwtRefreshExpiresIn,
    }
  );
};

export const verifyToken = (token) => {
  return jwt.verify(token, env.jwtSecret);
};

export const getCookieOptions = (maxAgeMs) => ({
  httpOnly: true,
  secure: env.isProd,
  sameSite: env.isProd ? "none" : "lax",
  maxAge: maxAgeMs,
  path: "/",
});
