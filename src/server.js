// Runs the task board API on a real port so you can curl it.
// Usage: npm start  (then http://localhost:3000; override with PORT=4000)

import { createApp } from "./app.js";

const port = Number(process.env.PORT ?? 3000);

createApp().listen(port, () => {
  console.log(`Task board API listening on http://localhost:${port}`);
  console.log("Press Ctrl+C to stop. Restarting resets the board — it's in-memory.");
});
