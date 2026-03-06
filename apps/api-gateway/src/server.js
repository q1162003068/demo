const http = require("node:http");
const { collectBody, logRequest, sendJson } = require("@demo/shared");

const port = Number(process.env.PORT || 3000);

const registry = {
  user: process.env.USER_SERVICE_URL || "http://127.0.0.1:3001",
  order: process.env.ORDER_SERVICE_URL || "http://127.0.0.1:3002",
  inventory: process.env.INVENTORY_SERVICE_URL || "http://127.0.0.1:3003"
};

function filterHeaders(headers, body) {
  const nextHeaders = { ...headers };
  delete nextHeaders.host;

  if (!body) {
    delete nextHeaders["content-length"];
  } else {
    nextHeaders["content-length"] = Buffer.byteLength(body).toString();
  }

  return nextHeaders;
}

async function proxyRequest(serviceKey, req, res, targetPath) {
  const serviceUrl = registry[serviceKey];

  if (!serviceUrl) {
    sendJson(res, 500, {
      message: `Service registry for ${serviceKey} is missing`
    });
    return;
  }

  const incomingUrl = new URL(req.url, `http://${req.headers.host}`);
  const upstreamUrl = new URL(targetPath, serviceUrl);
  upstreamUrl.search = incomingUrl.search;

  try {
    const body =
      req.method === "GET" || req.method === "HEAD" ? undefined : await collectBody(req);

    const upstreamResponse = await fetch(upstreamUrl, {
      method: req.method,
      headers: filterHeaders(req.headers, body),
      body
    });

    const upstreamContentType =
      upstreamResponse.headers.get("content-type") || "application/json; charset=utf-8";
    const upstreamPayload = await upstreamResponse.text();

    res.writeHead(upstreamResponse.status, {
      "content-type": upstreamContentType
    });
    res.end(upstreamPayload);
  } catch (error) {
    sendJson(res, 502, {
      message: `Failed to reach ${serviceKey} service`,
      error: error.message
    });
  }
}

const server = http.createServer(async (req, res) => {
  logRequest("api-gateway", req);

  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && url.pathname === "/health") {
    sendJson(res, 200, {
      service: "api-gateway",
      status: "ok",
      registry
    });
    return;
  }

  if (req.method === "GET" && url.pathname === "/services") {
    sendJson(res, 200, registry);
    return;
  }

  if (url.pathname === "/api/users" || url.pathname.startsWith("/api/users/")) {
    const targetPath = url.pathname.replace(/^\/api/, "");
    await proxyRequest("user", req, res, targetPath);
    return;
  }

  if (url.pathname === "/api/orders" || url.pathname.startsWith("/api/orders/")) {
    const targetPath = url.pathname.replace(/^\/api/, "");
    await proxyRequest("order", req, res, targetPath);
    return;
  }

  if (url.pathname === "/api/inventory" || url.pathname.startsWith("/api/inventory/")) {
    const targetPath = url.pathname.replace(/^\/api/, "");
    await proxyRequest("inventory", req, res, targetPath);
    return;
  }

  sendJson(res, 404, {
    message: "Gateway route not found"
  });
});

server.listen(port, () => {
  console.log(`api-gateway listening on http://127.0.0.1:${port}`);
});
