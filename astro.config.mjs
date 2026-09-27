import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  outDir: "./out",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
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
