import mongoose from "mongoose";

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    throw new Error("MONGODB_URI is missing. Add it to backend/.env");
  }

  await mongoose.connect(mongoURI, { dbName: "CampusComplaintDB" });
  console.log("MongoDB connected: CampusComplaintDB");
};

export default connectDB;
