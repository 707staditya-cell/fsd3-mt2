import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import app from "./app.js";
import "dotenv/config";

test("complaint lifecycle, validation, filters and dashboard", async (t) => {
  const name = "CampusComplaintTest_" + Date.now();
  await mongoose.connect(
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017",
    { dbName: name, serverSelectionTimeoutMS: 5000 },
  );
  const server = app.listen(0, "127.0.0.1");
  t.after(async () => {
    server.close();
    await mongoose.connection.collection("complaints").deleteMany({});
    await mongoose.disconnect();
  });
  await new Promise((resolve) => server.once("listening", resolve));
  async function api(path, method = "GET", body, expected = 200) {
    const r = await fetch(
      "http://127.0.0.1:" + server.address().port + "/api/" + path,
      {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      },
    );
    assert.equal(r.status, expected);
    return r.json();
  }
  const sample = {
    studentName: "Test Student",
    email: "student@example.org",
    rollNumber: "0012",
    category: "Library",
    location: "Desk 3",
    description: "Lamp is broken",
    status: "Resolved",
  };
  for (const bad of [
    { email: "invalid" },
    { location: " " },
    { category: "Sports" },
    { rollNumber: 12 },
  ]) {
    await api("complaints", "POST", { ...sample, ...bad }, 400);
  }
  const c = await api("complaints", "POST", sample, 201);
  assert.equal(c.status, "Pending");
  assert.ok(c.createdAt && c.updatedAt);
  const path = "complaints/" + c._id;
  assert.deepEqual(await api(path), c);
  assert.deepEqual(
    await api("complaints?rollNumber=001&category=Library&status=Pending"),
    [c],
  );
  assert.deepEqual(await api("complaints?category=Internet"), []);
  await api(path, "PUT", { status: "Closed" }, 400);
  await api(path, "PUT", { status: "In Progress", location: "Reading room" });
  assert.equal((await api(path)).location, "Reading room");
  assert.deepEqual(await api("dashboard"), {
    total: 1,
    pending: 0,
    inProgress: 1,
    resolved: 0,
  });
  await api(path, "PUT", { status: "Resolved" });
  assert.equal((await api("dashboard")).resolved, 1);
  await api(path, "DELETE");
  await api(path, "GET", undefined, 404);
  await api("complaints/bad", "GET", undefined, 400);
  assert.equal((await api("dashboard")).total, 0);
});
