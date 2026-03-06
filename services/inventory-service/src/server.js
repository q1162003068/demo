const http = require("node:http");
const { logRequest, notFound, sendJson } = require("@demo/shared");

const port = Number(process.env.PORT || 3003);

const inventory = [
  { sku: "sku-book-001", name: "Distributed Systems Book", stock: 42 },
  { sku: "sku-mouse-002", name: "Wireless Mouse", stock: 15 },
  { sku: "sku-keyboard-003", name: "Mechanical Keyboard", stock: 8 }
];

const server = http.createServer((req, res) => {
  logRequest("inventory-service", req);

  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && url.pathname === "/health") {
    sendJson(res, 200, {
      service: "inventory-service",
      status: "ok",
      totalItems: inventory.length
    });
    return;
  }

  if (req.method === "GET" && url.pathname === "/inventory") {
    sendJson(res, 200, {
      items: inventory
    });
    return;
  }

  if (req.method === "GET" && url.pathname.startsWith("/inventory/")) {
    const sku = url.pathname.split("/")[2];
    const item = inventory.find((record) => record.sku === sku);

    if (!item) {
      sendJson(res, 404, {
        message: `Inventory item ${sku} not found`
      });
      return;
    }

    sendJson(res, 200, item);
    return;
  }

  notFound(res, "inventory-service");
});

server.listen(port, () => {
  console.log(`inventory-service listening on http://127.0.0.1:${port}`);
});
