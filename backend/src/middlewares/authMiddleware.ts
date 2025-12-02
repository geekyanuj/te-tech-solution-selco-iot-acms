import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "";

export interface JwtPayload {
  userId: string;
  roles: string[];
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export function authenticateJWT(req: Request, res: Response, next: NextFunction) {
  // Assume token is stored in httpOnly cookie named e.g. COOKIE_NAME or in Authorization header
  const token = req.cookies?.[process.env.COOKIE_NAME || "token"] || req.header("Authorization")?.replace("Bearer ", "");
  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

export function authorizeRoles(allowed: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Not authenticated" });
    }
    const roles = req.user.roles;
    const has = roles.some(r => allowed.includes(r));
    if (!has) {
      return res.status(403).json({ message: "Forbidden: insufficient rights" });
    }
    next();
  };
}
