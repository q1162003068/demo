const http = require("node:http");
const { logRequest, notFound, readJsonBody, sendJson } = require("@demo/shared");

const port = Number(process.env.PORT || 3001);

const users = [
  { id: "u-1001", name: "Alice", role: "admin" },
  { id: "u-1002", name: "Bob", role: "operator" },
  { id: "u-1003", name: "Carol", role: "viewer" }
];

const server = http.createServer(async (req, res) => {
  logRequest("user-service", req);

  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && url.pathname === "/health") {
    sendJson(res, 200, {
      service: "user-service",
      status: "ok",
      totalUsers: users.length
    });
    return;
  }

  if (req.method === "GET" && url.pathname === "/users") {
    sendJson(res, 200, {
      items: users
    });
    return;
  }

  if (req.method === "GET" && url.pathname.startsWith("/users/")) {
    const userId = url.pathname.split("/")[2];
    const user = users.find((item) => item.id === userId);

    if (!user) {
      sendJson(res, 404, {
        message: `User ${userId} not found`
      });
      return;
    }

    sendJson(res, 200, user);
    return;
  }

  if (req.method === "POST" && url.pathname === "/users") {
    try {
      const payload = await readJsonBody(req);
      const user = {
        id: payload.id || `u-${Date.now()}`,
        name: payload.name || "Unnamed",
        role: payload.role || "viewer"
      };

      users.push(user);
      sendJson(res, 201, user);
    } catch (error) {
      sendJson(res, 400, {
        message: "Invalid JSON payload",
        error: error.message
      });
    }
    return;
  }

  notFound(res, "user-service");
});

server.listen(port, () => {
  console.log(`user-service listening on http://127.0.0.1:${port}`);
});
