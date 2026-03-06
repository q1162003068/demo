const http = require("node:http");
const { logRequest, notFound, sendJson } = require("@demo/shared");

const port = Number(process.env.PORT || 3002);

const orders = [
  { id: "o-2001", userId: "u-1001", amount: 199.99, status: "paid" },
  { id: "o-2002", userId: "u-1002", amount: 59.5, status: "pending" },
  { id: "o-2003", userId: "u-1003", amount: 12.8, status: "shipped" }
];

const server = http.createServer((req, res) => {
  logRequest("order-service", req);

  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && url.pathname === "/health") {
    sendJson(res, 200, {
      service: "order-service",
      status: "ok",
      totalOrders: orders.length
    });
    return;
  }

  if (req.method === "GET" && url.pathname === "/orders") {
    sendJson(res, 200, {
      items: orders
    });
    return;
  }

  if (req.method === "GET" && url.pathname.startsWith("/orders/")) {
    const orderId = url.pathname.split("/")[2];
    const order = orders.find((item) => item.id === orderId);

    if (!order) {
      sendJson(res, 404, {
        message: `Order ${orderId} not found`
      });
      return;
    }

    sendJson(res, 200, order);
    return;
  }

  notFound(res, "order-service");
});

server.listen(port, () => {
  console.log(`order-service listening on http://127.0.0.1:${port}`);
});
