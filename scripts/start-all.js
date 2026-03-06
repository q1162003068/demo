const { spawn } = require("node:child_process");

const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
const workspaces = [
  "@demo/user-service",
  "@demo/order-service",
  "@demo/inventory-service",
  "@demo/api-gateway"
];

const children = workspaces.map((workspaceName) => {
  const child = spawn(npmCommand, ["run", "start", "-w", workspaceName], {
    stdio: "inherit",
    shell: false
  });

  child.on("exit", (code) => {
    if (code !== 0) {
      console.error(`${workspaceName} exited with code ${code}`);
    }
  });

  return child;
});

function shutdown(signal) {
  console.log(`Received ${signal}, shutting down services...`);
  for (const child of children) {
    child.kill(signal);
  }
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
