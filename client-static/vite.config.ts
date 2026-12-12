import { defineConfig } from "vite";
import reactRefresh from "@vitejs/plugin-react-refresh";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/pern-todo-list/",
  optimizeDeps: {
    disabled: true,
  },
  plugins: [reactRefresh()],
});
