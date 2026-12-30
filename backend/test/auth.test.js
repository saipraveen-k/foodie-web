// Runs without a database: saving a user and looking one up are replaced.
process.env.JWT_SECRET = "test-secret";
const { test, before, after } = require("node:test");
const assert = require("node:assert");
const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

let server, base;
before(async () => {
  User.findOne = async () => null;
  User.prototype.save = async function () { return this; };
  const app = express().use(express.json());
  app.use("/api/auth", require("../routes/authRoutes"));
  app.use("/api/food", require("../routes/foodRoutes"));
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}/api`;
});
after(() => server.close());

const post = (path, body) =>
  fetch(base + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

test("signing up can't create an admin", async () => {
  const res = await post("/auth/register", { name: "Eve", email: "eve@example.com", password: "secret1", role: "admin" });
  assert.equal(res.status, 201);
  const { user, token } = await res.json();
  assert.equal(user.role, "user");
  assert.equal(jwt.decode(token).role, "user");
});

test("adding foods in bulk needs an admin", async () => {
  assert.equal((await post("/food/bulk-add", [])).status, 404);
  assert.equal((await post("/food/bulk-add-admin", [{}])).status, 401);
});
