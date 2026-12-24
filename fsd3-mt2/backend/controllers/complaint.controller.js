import mongoose from "mongoose";
import Complaint from "../models/Complaint.js";

export const createComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.create(req.body);
    return res.status(201).json({ message: "Complaint submitted successfully", complaint });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Unable to create complaint" });
  }
};

export const getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    return res.status(200).json(complaints);
  } catch {
    return res.status(500).json({ message: "Unable to fetch complaints" });
  }
};

export const getComplaintById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    return res.status(200).json(complaint);
  } catch {
    return res.status(500).json({ message: "Unable to fetch complaint" });
  }
};

export const updateComplaint = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }
    const allowedFields = ["studentName", "rollNumber", "email", "category", "location", "description", "status"];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }

    const complaint = await Complaint.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    return res.status(200).json({ message: "Complaint updated successfully", complaint });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Unable to update complaint" });
  }
};

export const deleteComplaint = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    return res.status(200).json({ message: "Complaint deleted successfully" });
  } catch {
    return res.status(500).json({ message: "Unable to delete complaint" });
  }
};
