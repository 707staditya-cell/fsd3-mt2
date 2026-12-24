import Complaint from "../models/Complaint.js";

export const getDashboardStats = async (_req, res) => {
  try {
    const [total, pending, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: "Pending" }),
      Complaint.countDocuments({ status: "In Progress" }),
      Complaint.countDocuments({ status: "Resolved" })
    ]);

    return res.status(200).json({ total, pending, inProgress, resolved });
  } catch {
    return res.status(500).json({ message: "Unable to fetch dashboard statistics" });
  }
};
