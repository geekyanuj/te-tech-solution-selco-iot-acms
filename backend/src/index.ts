import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import locationRoutes from "./routes/locationRoutes";
import { errorHandler } from "./middlewares/errorHandler";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());
// CORS: allow frontend origin and allow credentials
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));

// Connect DB
connectDB().catch(err => {
  console.error("Failed to connect DB:", err);
  process.exit(1);
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/locations", locationRoutes);

// Error handler (last)
app.use(errorHandler);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
