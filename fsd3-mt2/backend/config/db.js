import mongoose from "mongoose";

export default function connectDB() {
  return mongoose.connect(
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017",
    {
      dbName: "CampusComplaintDB",
      serverSelectionTimeoutMS: 10000,
    },
  );
}
