import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "../models/User"; 

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "";

export async function connectDB() {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  await mongoose.connect(MONGODB_URI);
  console.log("MongoDB connected");

  // Ensure User collection is created by inserting a default Admin user (if none exists)
  const userCount = await User.countDocuments();
  if (userCount === 0) {
    const defaultAdmin = new User({
      username: "tetech",
      email: "tetech@tetech.com",
      password: "tetech@123", // will be hashed by the pre-save hook
      role: "Admin",
    });

    await defaultAdmin.save();
    console.log("Default admin user created");
  } else {
    console.log("User collection already initialized");
  }
}
