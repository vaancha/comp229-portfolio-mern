// server/db.js
import mongoose from "mongoose";

export default async function connectDB() {
  const connectionString = process.env.MONGODB_URI;

  if (!connectionString) {
    console.error(
      "MONGODB_URI is not set. Create a .env file in the project root with your MongoDB Atlas connection string."
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(connectionString);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
}