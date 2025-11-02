// lib/config/env.ts

// Helper to safely fetch environment variables
const getEnv = (key: string, required = true): string => {
  const value = process.env[key];
  if (!value && required) {
    throw new Error(`❌ Missing environment variable: ${key}`);
  }
  return value!;
};

export const ENV = {
  // Server
  PORT: parseInt(process.env.PORT || "5000", 10),
  NODE_ENV: process.env.NODE_ENV || "development",

  // Database
  MONGODB_URI: getEnv("MONGODB_URI"),

  // Session / Security
  SESSION_SECRET: getEnv("SESSION_SECRET"),

  // URLs
  FRONTEND_URL: getEnv("FRONTEND_URL"),

  // AWS S3
  AWS: {
    ACCESS_KEY_ID: getEnv("AWS_ACCESS_KEY_ID"),
    SECRET_ACCESS_KEY: getEnv("AWS_SECRET_ACCESS_KEY"),
    REGION: getEnv("AWS_REGION"),
    BUCKET_NAME: getEnv("AWS_BUCKET_NAME"),
  },

  // Payment (Stripe)
  STRIPE_SECRET_KEY: getEnv("STRIPE_SECRET_KEY", false),
};
