// create the database configuration file
import mongoose = require("mongoose");
import dotenv = require("dotenv");
dotenv.config();

// Connect Database..
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "undefined db url");
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection error:", error);
  }
};

export = connectDB;
