import { Request, Response } from "express";
import { LocationModel } from "../models/Location";

// Get all locations
export const getAllLocations = async (_req: Request, res: Response) => {
  const locations = await LocationModel.find();
  res.json(locations);
};

// Get a single location by name
export const getLocationByName = async (req: Request, res: Response) => {
  const { name } = req.params;
  const location = await LocationModel.findOne({ name });

  if (!location) return res.status(404).json({ message: "Location not found" });

  res.json(location);
};

// Add a new location
export const createLocation = async (req: Request, res: Response) => {
  const location = new LocationModel(req.body);
  await location.save();
  res.status(201).json(location);
};
