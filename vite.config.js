import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const MEDIA = /\.(webp|png|jpe?g|avif|pdf)$/i;

// Every image and PDF in public/, so the page only shows photos, screenshots and
// certificates that exist.
const listMedia = () =>
  readdirSync(fileURLToPath(new URL("./public", import.meta.url)), { recursive: true })
    .map((f) => "/" + String(f).replaceAll("\\", "/"))
    .filter((f) => MEDIA.test(f));

// While `npm run dev` is running, pick up files as they are added or removed.
const watchMedia = {
  name: "watch-public-media",
  configureServer(server) {
    let timer;
    const refresh = (file = "") => {
      if (!MEDIA.test(file) || !file.replaceAll("\\", "/").includes("/public/")) return;
      // Wait for copying to finish, and restart once for a batch of files.
      clearTimeout(timer);
      timer = setTimeout(() => server.restart(), 800);
    };
    server.watcher
      .on("add", refresh)
      .on("unlink", refresh)
      // Windows locks a file while it is being copied in. Unhandled, that error
      // would stop the dev server.
      .on("error", (err) => {
        if (err.code !== "EBUSY") server.config.logger.error(err.message);
        refresh(err.path);
      });
  },
};

// Update `base` to match your GitHub Pages repo name, e.g. "/portfolio/"
// Use "/" if you're deploying to a custom domain or a user/org page.
export default defineConfig({
  plugins: [react(), watchMedia],
  base: "/",
  define: { __PUBLIC_FILES__: JSON.stringify(listMedia()) },
  build: {
    outDir: "dist",
  },
});
