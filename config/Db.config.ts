import mongoose = require("mongoose");
import dotenv = require("dotenv");

dotenv.config();

const connectDB = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error("MONGO_URI environment variable is not set");
    }

    await mongoose.connect(mongoUri, {
      connectTimeoutMS: 30000,      // 30 seconds
      serverSelectionTimeoutMS: 30000
    });

    console.log("Database connected successfully ✅");
  } catch (error) {
    console.error("Database connection error ❌:", error);
    process.exit(1); // Stop server if DB fails to connect
  }
};

export = connectDB;
