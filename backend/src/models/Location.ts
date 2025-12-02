import mongoose, { Schema } from "mongoose";
import { ILocation } from "../types/location.types";

const chartSchema = new Schema({
    day: String,
    working: Number,
    saving: Number,
});

const locationSchema = new Schema<ILocation>({
    name: { type: String, required: true },
    floors: [{ type: String }],
    stats: {
        type: Map,
        of: new Schema({
            temp: String,
            totalEnergy: String,
            defected: String,
            total: String,
            on: String,
            off: String,
            chart: [
                {
                    day: String,
                    working: Number,
                    saving: Number,
                },
            ],
        }),
        default: {} // <--- Make stats optional at creation
    },
});


export const LocationModel = mongoose.model<ILocation>("Location", locationSchema);
