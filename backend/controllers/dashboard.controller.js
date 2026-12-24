import Complaint from "../models/Complaint.js";

export async function dashboard(req, res) {
  const groups = await Complaint.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);
  const counts = Object.fromEntries(groups.map((g) => [g._id, g.count]));
  res.json({
    total: groups.reduce((sum, g) => sum + g.count, 0),
    pending: counts.Pending || 0,
    inProgress: counts["In Progress"] || 0,
    resolved: counts.Resolved || 0,
  });
}
