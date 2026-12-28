import {
  registerService,
  loginService,
  refreshSessionService,
} from "../services/auth.service.js";
import { getCookieOptions } from "../utils/jwt.js";
import ApiResponse from "../utils/ApiResponse.js";

const ACCESS_COOKIE_MS = 7 * 24 * 60 * 60 * 1000;
const REFRESH_COOKIE_MS = 30 * 24 * 60 * 60 * 1000;

const setAuthCookies = (res, token, refreshToken) => {
  res.cookie("accessToken", token, getCookieOptions(ACCESS_COOKIE_MS));
  res.cookie("refreshToken", refreshToken, getCookieOptions(REFRESH_COOKIE_MS));
};

const clearAuthCookies = (res) => {
  res.clearCookie("accessToken", { path: "/" });
  res.clearCookie("refreshToken", { path: "/" });
};

export const register = async (req, res, next) => {
  try {
    const { user, token, refreshToken } = await registerService(req.body);
    setAuthCookies(res, token, refreshToken);

    return res.status(201).json(
      new ApiResponse(201, "User registered successfully", { user, token })
    );
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, token, refreshToken } = await loginService(email, password);
    setAuthCookies(res, token, refreshToken);

    return res.status(200).json(
      new ApiResponse(200, "Login successful", { user, token })
    );
  } catch (error) {
    next(error);
  }
};

export const refreshSession = async (req, res, next) => {
  try {
    const incoming = req.cookies?.refreshToken || req.body?.refreshToken;
    const { user, token, refreshToken } = await refreshSessionService(incoming);
    setAuthCookies(res, token, refreshToken);

    return res.status(200).json(
      new ApiResponse(200, "Session refreshed", { user, token })
    );
  } catch (error) {
    next(error);
  }
};

export const getCurrentUser = async (req, res, next) => {
  try {
    return res.status(200).json(
      new ApiResponse(200, "User fetched successfully", req.user)
    );
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res) => {
  clearAuthCookies(res);
  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};
