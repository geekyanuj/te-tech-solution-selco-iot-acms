import { Request, Response } from "express";
import { User } from "../models/User";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// ✅ Explicit types
const JWT_SECRET = process.env.JWT_SECRET ?? "defaultSecret";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? "1d";
const COOKIE_NAME = process.env.COOKIE_NAME ?? "token";

// ✅ Strong typing
function createToken(userId: string, role: string): string {
  const payload = { userId, role };

  return jwt.sign(payload, JWT_SECRET as jwt.Secret, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

// ✅ Cookie setup
function setTokenCookie(res: Response, token: string) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });
}

// ✅ Register handler
export async function register(req: Request, res: Response) {
  const { username, email, password, role } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(409).json({ message: "User already exists" });
  }

  const user = new User({
    username,
    email,
    password,
    role,
  });

  await user.save();

  const token = createToken(user._id.toString(), user.role);
  setTokenCookie(res, token);

  return res.status(201).json({
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role,
  });
}

// ✅ Login handler
export async function login(req: Request, res: Response) {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const match = await user.comparePassword(password);
  if (!match) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = createToken(user._id.toString(), user.role);
  setTokenCookie(res, token);

  return res.json({
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role,
  });
}

// ✅ Logout handler
export async function logout(req: Request, res: Response) {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  return res.json({ message: "Logged out" });
}

// ✅ Get current user info
export async function me(req: Request, res: Response) {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  const user = await User.findById(req.user.userId).select("-password");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.json({
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role,
  });
}
