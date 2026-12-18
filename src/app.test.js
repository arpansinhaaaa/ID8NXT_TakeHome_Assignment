// Tests for the task board API as it exists today.
// Everything in this file passes. Run the whole suite with: npm test

import { test } from "node:test";
import assert from "node:assert/strict";
import { createBoard } from "./app.js";

test("GET /tasks starts empty", () => {
  const api = createBoard();

  const result = api.handle({ method: "GET", url: "/tasks" });

  assert.equal(result.status, 200);
  assert.deepEqual(result.body, []);
});

test("POST /tasks creates a task", () => {
  const api = createBoard();

  const created = api.handle({ method: "POST", url: "/tasks", body: { title: "Write the launch email" } });
  const list = api.handle({ method: "GET", url: "/tasks" });

  assert.equal(created.status, 201);
  assert.equal(created.body.title, "Write the launch email");
  assert.equal(created.body.done, false);
  assert.ok(created.body.id >= 1);
  assert.equal(typeof created.body.createdAt, "string");

  assert.equal(list.body.length, 1);
  assert.equal(list.body[0].title, "Write the launch email");
});

test("POST /tasks without a title is rejected", () => {
  const api = createBoard();

  const result = api.handle({ method: "POST", url: "/tasks", body: {} });

  assert.equal(result.status, 400);
  assert.ok(result.body.error.includes("title"));
});

test("POST /tasks/:id/done marks a task done", () => {
  const api = createBoard();

  api.handle({ method: "POST", url: "/tasks", body: { title: "Ship the weekly report" } });
  api.handle({ method: "POST", url: "/tasks", body: { title: "Book the offsite" } });

  const result = api.handle({ method: "POST", url: "/tasks/2/done" });

  assert.equal(result.status, 200);
  assert.equal(result.body.done, true);
});

test("POST /tasks/:id/done returns 404 for a missing task", () => {
  const api = createBoard();

  const result = api.handle({ method: "POST", url: "/tasks/999/done" });

  assert.equal(result.status, 404);
});

test("unknown routes return a 404", () => {
  const api = createBoard();

  const result = api.handle({ method: "GET", url: "/nope" });

  assert.equal(result.status, 404);
});
