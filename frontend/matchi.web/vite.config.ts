import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  publicDir: "../public",

  build: {
    target: "es2022",
  },

  server: {
    host: "0.0.0.0",
    port: 5173
    ,

proxy: {
  "/api": {
    target: "http://0.0.0.0:5262",
    changeOrigin: true,
  },
},
  },
});