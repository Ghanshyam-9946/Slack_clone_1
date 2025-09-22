import mongoose from "mongoose"
import { ENV } from "./env.js"

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(ENV.MONGO_URI, {
      
    });

    const dbName = conn.connection.name;
    console.log("Mongo DB Connected successfully:", conn.connection.host);
    console.log("Connected to DB:", dbName);
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
    process.exit(1);
  }
};
