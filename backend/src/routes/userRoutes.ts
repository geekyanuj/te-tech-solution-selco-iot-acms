import express from "express";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController";
import { authenticateJWT, authorizeRoles } from "../middlewares/authMiddleware";

const router = express.Router();

router.use(authenticateJWT);

// Only ADMIN can access user management
router.get("/", authorizeRoles(["ADMIN"]), getAllUsers);
router.get("/:id", authorizeRoles(["ADMIN", "MANAGER"]), getUserById);
router.put("/:id", authorizeRoles(["ADMIN"]), updateUser);
router.delete("/:id", authorizeRoles(["ADMIN"]), deleteUser);

export default router;
