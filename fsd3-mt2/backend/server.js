import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const port = process.env.PORT || 5000;
try {
  await connectDB();
  app.listen(port, () =>
    console.log("CampusComplaintDB connected. Listening on port", port),
  );
} catch {
  console.error(
    "MongoDB connection failed. Check the running service, MONGODB_URI and network access.",
  );
  process.exit(1);
}
