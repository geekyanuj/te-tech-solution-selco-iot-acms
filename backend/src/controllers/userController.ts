import { Request, Response } from "express";
import { User } from "../models/User";

export async function getAllUsers(req: Request, res: Response) {
  const users = await User.find().select("-password");
  res.json(users);
}

export async function getUserById(req: Request, res: Response) {
  const id = req.params.id;
  const user = await User.findById(id).select("-password");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
}

// Admin only: update roles, etc.
export async function updateUser(req: Request, res: Response) {
  const id = req.params.id;
  const { username, email, roles } = req.body;
  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  if (username) user.username = username;
  if (email) user.email = email;
  if (roles && Array.isArray(roles)) user.roles = roles;
  await user.save();
  res.json({
    id: user._id,
    username: user.username,
    email: user.email,
    roles: user.roles,
  });
}

export async function deleteUser(req: Request, res: Response) {
  const id = req.params.id;
  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  await user.remove();
  res.json({ message: "User deleted" });
}
