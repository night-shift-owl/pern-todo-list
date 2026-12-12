const { spawn } = require("child_process");

const child = spawn(
  process.execPath,
  ["./node_modules/vite/bin/vite.js", "--host", "0.0.0.0", "--port", "3000", "--base", "/apps/pern-todo-list/"],
  {
    stdio: "inherit",
  }
);

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
