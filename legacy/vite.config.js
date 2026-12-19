import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import order from "./api/order.js";

function orders(server) {
  server.middlewares.use("/api/order", order);
}

export default defineConfig({
  plugins: [
    react(),
    { name: "shop-orders", configureServer: orders, configurePreviewServer: orders },
  ],
  server: { port: 5173 },
});
