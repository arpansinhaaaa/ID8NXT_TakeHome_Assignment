// Prints what the API returns for a few requests, so you can see it working
// without starting a server.
//
// Run it with: npm run demo

import { createBoard } from "../src/app.js";

const api = createBoard();

console.log("Task board demo — every run starts with a fresh, empty board.\n");

const titles = [
  "Review the design draft",
  "Send the customer update",
  "Refill the coffee machine",
];

for (const title of titles) {
  const created = api.handle({ method: "POST", url: "/tasks", body: { title } });
  console.log(`POST /tasks        -> ${created.status} ${JSON.stringify(created.body)}`);
}

console.log("");
const done = api.handle({ method: "POST", url: "/tasks/1/done" });
console.log(`POST /tasks/1/done -> ${done.status} ${JSON.stringify(done.body)}\n`);

const list = api.handle({ method: "GET", url: "/tasks" });
console.log("GET /tasks ->");
console.log(JSON.stringify(list.body, null, 2));

console.log(`
Try it yourself against a live server:
  npm start
  curl http://localhost:3000/tasks
  curl -X POST http://localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"Hello"}'
`);
