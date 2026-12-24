import mongoose from "mongoose";

export const categories = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];
export const statuses = ["Pending", "In Progress", "Resolved"];
const field = (maxlength) => ({
  type: String,
  trim: true,
  required: true,
  maxlength,
});
const schema = new mongoose.Schema(
  {
    studentName: field(100),
    rollNumber: { ...field(40), match: /^[A-Za-z0-9][A-Za-z0-9_/-]*$/ },
    email: {
      ...field(254),
      lowercase: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    category: { ...field(30), enum: categories },
    location: field(150),
    description: field(2000),
    status: { ...field(20), enum: statuses, default: "Pending" },
  },
  { timestamps: true, collection: "complaints", versionKey: false },
);

export default mongoose.model("Complaint", schema);
