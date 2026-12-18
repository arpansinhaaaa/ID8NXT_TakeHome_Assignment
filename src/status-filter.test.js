// ⚠️ These three tests are failing on purpose.
//
// They describe a feature the API does not have yet:
// filtering the task list with `GET /tasks?status=done` or `?status=todo`.
//
// If you're working through README.md, this file is your first real task:
// hand it to your coding agent and have it make the tests pass — without
// changing a single line in this file.

import { test } from "node:test";
import assert from "node:assert/strict";
import { createBoard } from "./app.js";

// Same starting point for every test: three tasks, two of them done.
function seedBoard() {
  const api = createBoard();
  api.handle({ method: "POST", url: "/tasks", body: { title: "Review the design draft" } });
  api.handle({ method: "POST", url: "/tasks", body: { title: "Send the customer update" } });
  api.handle({ method: "POST", url: "/tasks", body: { title: "Refill the coffee machine" } });
  api.handle({ method: "POST", url: "/tasks/1/done" });
  api.handle({ method: "POST", url: "/tasks/3/done" });
  return api;
}

test("GET /tasks?status=done returns only the tasks that are done", () => {
  // Two of the three seeded tasks are done, so exactly those two may come back.
  const api = seedBoard();

  const result = api.handle({ method: "GET", url: "/tasks?status=done" });

  assert.equal(result.status, 200);
  assert.equal(result.body.length, 2);
  assert.ok(result.body.every((task) => task.done));
});

test("GET /tasks?status=todo returns only the tasks that are not done", () => {
  // Only "Send the customer update" is still open, so only it may come back.
  const api = seedBoard();

  const result = api.handle({ method: "GET", url: "/tasks?status=todo" });

  assert.equal(result.status, 200);
  assert.equal(result.body.length, 1);
  assert.equal(result.body[0].title, "Send the customer update");
  assert.ok(result.body.every((task) => !task.done));
});

test("GET /tasks?status=bogus is rejected with a helpful error", () => {
  // A filter we don't understand should fail loudly and name the two valid values.
  const api = seedBoard();

  const result = api.handle({ method: "GET", url: "/tasks?status=bogus" });

  assert.equal(result.status, 400);
  assert.ok(result.body.error.includes("done"));
  assert.ok(result.body.error.includes("todo"));
});
