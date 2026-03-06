const endpoints = [
  "http://127.0.0.1:3000/health",
  "http://127.0.0.1:3000/api/users",
  "http://127.0.0.1:3000/api/orders",
  "http://127.0.0.1:3000/api/inventory"
];

async function main() {
  for (const endpoint of endpoints) {
    const response = await fetch(endpoint);
    const payload = await response.json();

    console.log(`${response.status} ${endpoint}`);
    console.log(JSON.stringify(payload, null, 2));
  }
}

main().catch((error) => {
  console.error("Healthcheck failed:", error.message);
  process.exit(1);
});
