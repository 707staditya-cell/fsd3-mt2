import express from "express";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import complaints from "./routes/complaint.routes.js";
import dashboard from "./routes/dashboard.routes.js";

const app = express();
app.use(express.json({ limit: "32kb" }));
app.use("/api/complaints", complaints);
app.use("/api/dashboard", dashboard);
app.use("/api", (req, res) =>
  res.status(404).json({ message: "Unknown API route." }),
);

const dist = fileURLToPath(new URL("../frontend/dist/", import.meta.url));
if (existsSync(dist + "index.html")) {
  app.use(express.static(dist));
  app.get("/{*path}", (req, res) => res.sendFile(dist + "index.html"));
}
app.use((err, req, res, next) => {
  if (err.name === "ValidationError") {
    return res
      .status(400)
      .json({
        message: "Check these fields — " + Object.keys(err.errors).join(", "),
      });
  }
  if (err.name === "CastError")
    return res.status(400).json({ message: "Invalid complaint ID." });
  if (err.status === 400)
    return res
      .status(400)
      .json({ message: err.type ? "Invalid JSON." : err.message });
  if (err.status === 413)
    return res.status(413).json({ message: "Request too large." });
  res.status(500).json({ message: "Unable to process your request." });
});
export default app;
