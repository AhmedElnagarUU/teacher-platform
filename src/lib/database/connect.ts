import mongoose from "mongoose";
import {logger} from "@/lib/logger/logger";
import { ENV } from "@/lib/config/env";



const MONGODB_URI = ENV.MONGODB_URI;
let isConnected = false;

export async function connectDB() {
  if (isConnected) return;

  try {
    const db = await mongoose.connect(MONGODB_URI);
    isConnected = true;
    logger.info({ db: db.connection.name }, "MongoDB connected successfully");
  } catch (error) {
    logger.error({ error }, "MongoDB connection failed");
    throw new Error("Failed to connect to MongoDB");
  }
}
