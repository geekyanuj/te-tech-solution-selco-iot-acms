import express from "express";
import {
  getAllLocations,
  getLocationByName,
  createLocation,
} from "../controllers/locationController";

const router = express.Router();

router.get("/", getAllLocations);
router.get("/:name", getLocationByName);
router.post("/", createLocation);

export default router;
