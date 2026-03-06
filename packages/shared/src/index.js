function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8"
  });
  res.end(JSON.stringify(payload, null, 2));
}

function logRequest(serviceName, req) {
  console.log(`[${serviceName}] ${req.method} ${req.url}`);
}

function collectBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];

    req.on("data", (chunk) => {
      chunks.push(chunk);
    });

    req.on("end", () => {
      resolve(Buffer.concat(chunks).toString("utf8"));
    });

    req.on("error", reject);
  });
}

async function readJsonBody(req) {
  const rawBody = await collectBody(req);

  if (!rawBody) {
    return {};
  }

  return JSON.parse(rawBody);
}

function notFound(res, serviceName) {
  sendJson(res, 404, {
    service: serviceName,
    message: "Route not found"
  });
}

module.exports = {
  collectBody,
  logRequest,
  notFound,
  readJsonBody,
  sendJson
};
