// lib/logger/index.ts
import pino from "pino";
import { fileTransport } from "./transports";

 export  const logger = pino(
  {
    level: process.env.NODE_ENV === "development" ? "debug" : "info",
    timestamp: pino.stdTimeFunctions.isoTime,
  },
  process.env.NODE_ENV === "development" ? undefined : fileTransport
);
