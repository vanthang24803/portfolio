import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  outDir: "./out",
  integrations: [react()],
  security: {
    checkOrigin: false,
    allowedDomains: [{}],
  },
  server: {
    host: true,
  },
  vite: {
    plugins: [
      tailwindcss(),
      {
        name: "allow-all-sec-fetch",
        configureServer(server) {
          process.nextTick(() => {
            server.middlewares.stack.unshift({
              route: "",
              handle(req, res, next) {
                if (req.headers["sec-fetch-site"] === "cross-site") {
                  req.headers["sec-fetch-site"] = "same-origin";
                }
                res.setHeader("Access-Control-Allow-Origin", "*");
                res.setHeader("Access-Control-Allow-Methods", "*");
                res.setHeader("Access-Control-Allow-Headers", "*");
                if (req.method === "OPTIONS") {
                  res.statusCode = 204;
                  res.end();
                  return;
                }
                next();
              },
            });
          });
        },
      },
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        "next/link": path.resolve(__dirname, "./src/lib/next-shims.tsx"),
        "next/image": path.resolve(__dirname, "./src/lib/next-shims.tsx"),
        "next-intl": path.resolve(__dirname, "./src/components/locale-provider.tsx"),
      },
    },
  },
});
