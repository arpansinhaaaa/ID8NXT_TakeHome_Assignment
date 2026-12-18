// A tiny task board API, built with nothing but Node's built-in modules.
// No frameworks, no dependencies: if you have Node installed, this runs.
//
// The whole API is one small object. createBoard() gives you a fresh board
// whose handle() turns a request ({ method, url, body }) into a response
// ({ status, body }). createApp() wraps a board in a real HTTP server, so
// the same logic serves the tests, the demo, and curl.

import { createServer } from "node:http";

// Larger than any task you would POST, small enough to reject accidental uploads.
const MAX_BODY_BYTES = 64 * 1024;

// Thrown when a request's JSON body cannot be parsed; becomes a clean 400.
class BadRequestError extends Error {}

export function createBoard() {
  const tasks = new Map();
  let nextId = 1;

  return {
    // The whole task board API: a request in, a response out.
    handle(request) {
      const url = new URL(request.url, "http://localhost");

      // GET /tasks — list every task on the board.
      if (request.method === "GET" && url.pathname === "/tasks") {
        return { status: 200, body: [...tasks.values()] };
      }

      // POST /tasks — create a task from a JSON body like { "title": "..." }.
      if (request.method === "POST" && url.pathname === "/tasks") {
        const title = typeof request.body?.title === "string" ? request.body.title.trim() : "";
        if (title === "") {
          return { status: 400, body: { error: "A task needs a non-empty 'title'." } };
        }
        const task = {
          id: nextId++,
          title,
          done: false,
          createdAt: new Date().toISOString(),
        };
        tasks.set(task.id, task);
        return { status: 201, body: task };
      }

      // POST /tasks/:id/done — mark an existing task as done.
      const doneMatch = request.method === "POST" && url.pathname.match(/^\/tasks\/(\d+)\/done$/);
      if (doneMatch) {
        const id = Number(doneMatch[1]);
        const task = tasks.get(id);
        if (!task) {
          return { status: 404, body: { error: `No task with id ${id}.` } };
        }
        task.done = true;
        return { status: 200, body: task };
      }

      // Anything else is a route we don't have (yet).
      return { status: 404, body: { error: `No route for ${request.method} ${url.pathname}.` } };
    },
  };
}

// Wraps a fresh board in a real HTTP server. Used by `npm start`.
export function createApp() {
  const board = createBoard();

  return createServer(async (req, res) => {
    let result;
    try {
      const body = await readJsonBody(req);
      result = board.handle({ method: req.method, url: req.url, body });
    } catch (error) {
      if (error instanceof BadRequestError) {
        result = { status: 400, body: { error: error.message } };
      } else {
        console.error("Unhandled error while serving a request:", error);
        result = { status: 500, body: { error: "Something went wrong on our side." } };
      }
    }
    json(res, result.status, result.body);
  });
}

function json(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(payload),
  });
  res.end(payload);
}

async function readJsonBody(req) {
  const raw = await readBody(req, MAX_BODY_BYTES);
  try {
    return JSON.parse(raw === "" ? "{}" : raw);
  } catch {
    throw new BadRequestError("Request body must be valid JSON.");
  }
}

function readBody(req, maxBytes) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new BadRequestError(`Request body must be smaller than ${maxBytes} bytes.`));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}
