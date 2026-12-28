import ApiError from "../utils/ApiError.js";
import {
  findUserByEmail,
  createUser,
} from "../repositories/auth.repository.js";
import User from "../models/User.js";
import {
  generateToken,
  generateRefreshToken,
  verifyToken,
} from "../utils/jwt.js";

const toUserResponse = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

export const registerService = async (payload) => {
  const existing = await findUserByEmail(payload.email);

  if (existing) {
    throw new ApiError(409, "Email already exists");
  }

  // Prevent privilege escalation: force role to "user"
  const { role: _ignored, ...userData } = payload;
  const user = await createUser({
    ...userData,
    role: "user",
  });

  return {
    user: toUserResponse(user),
    token: generateToken(user),
    refreshToken: generateRefreshToken(user),
  };
};

export const loginService = async (email, password) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    throw new ApiError(401, "Invalid credentials");
  }

  return {
    user: toUserResponse(user),
    token: generateToken(user),
    refreshToken: generateRefreshToken(user),
  };
};

export const refreshSessionService = async (refreshToken) => {
  if (!refreshToken) {
    throw new ApiError(401, "Refresh token missing");
  }

  const decoded = verifyToken(refreshToken);
  if (decoded.type && decoded.type !== "refresh") {
    throw new ApiError(401, "Invalid refresh token");
  }

  const user = await User.findById(decoded.id).select("-password");
  if (!user) {
    throw new ApiError(401, "User not found");
  }

  return {
    user: toUserResponse(user),
    token: generateToken(user),
    refreshToken: generateRefreshToken(user),
  };
};
