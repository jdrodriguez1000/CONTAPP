import { defineConfig } from "vite";

// Two entries: the page and the service worker. The worker must be /sw.js, at the root and
// without a content code in its name, so it looks after the whole app (F-009).
export default defineConfig({
  build: {
    rolldownOptions: {
      input: { index: "index.html", sw: "src/serviceWorker.ts" },
      output: {
        entryFileNames: (chunk) => (chunk.name === "sw" ? "sw.js" : "assets/[name]-[hash].js"),
      },
    },
  },
});
