import Complaint, { categories, statuses } from "../models/Complaint.js";
const fields = [
  "studentName",
  "rollNumber",
  "email",
  "category",
  "location",
  "description",
  "status",
];

function validate(body) {
  if (
    !body ||
    Array.isArray(body) ||
    typeof body !== "object" ||
    !Object.keys(body).length ||
    Object.entries(body).some(
      ([key, value]) => !fields.includes(key) || typeof value !== "string",
    )
  ) {
    throw Object.assign(new Error("Supply complaint fields as text."), {
      status: 400,
    });
  }
}
export async function create(req, res) {
  validate(req.body);
  const item = await Complaint.create({ ...req.body, status: "Pending" });
  res.status(201).json(item);
}
export async function list(req, res) {
  const { rollNumber, category, status } = req.query;
  const filter = {};
  if (
    (status && !statuses.includes(status)) ||
    (category && !categories.includes(category)) ||
    (rollNumber &&
      (typeof rollNumber !== "string" ||
        !/^[a-zA-Z0-9_/-]{1,40}$/.test(rollNumber)))
  ) {
    return res
      .status(400)
      .json({ message: "Invalid category, status or roll number." });
  }
  if (status) filter.status = status;
  if (category) filter.category = category;
  if (rollNumber) filter.rollNumber = new RegExp(rollNumber, "i");
  res.json(await Complaint.find(filter).sort({ createdAt: -1, _id: -1 }));
}
function respond(res, item) {
  if (!item) return res.status(404).json({ message: "Complaint not found." });
  res.json(item);
}
export async function details(req, res) {
  respond(res, await Complaint.findById(req.params.id));
}
export async function update(req, res) {
  validate(req.body);
  respond(
    res,
    await Complaint.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true },
    ),
  );
}
export async function remove(req, res) {
  respond(res, await Complaint.findByIdAndDelete(req.params.id));
}
