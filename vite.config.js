import process from "node:process";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@mui/system/Unstable_Grid": "@mui/system/Grid",
    },
  },
  optimizeDeps: {
    include: [
      "react-quill",
      "@tiptap/react",
      "@tiptap/starter-kit",
      "@tiptap/extension-text-align",
      "@tiptap/extension-image",
      "@tiptap/extension-link",
      "@tiptap/extension-underline",
    ],
  },
  define: {
    global: "globalThis",
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true,
    hmr: process.env.DISABLE_HMR !== "true",
  },
  build: {
    emptyOutDir: false,
  },
});
