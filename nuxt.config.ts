import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";

const theme = process.env.ATOM_THEME || "dusk";

if (!["atom", "dusk", "official"].includes(theme)) {
  throw new Error(
    `Unknown ATOM_THEME "${theme}". Choose atom, dusk or official.`,
  );
}

// Official builds on Dusk, so pages it has not restyled yet keep Dusk's look.
const themeStyles = theme === "official" ? ["dusk", "official"] : [theme];

export default defineNuxtConfig({
  compatibilityDate: "2026-09-09",
  extends: [`./themes/${theme}`],
  experimental: { localLayerAliases: false },
  appConfig: {
    theme: {
      name: theme,
      defaultMode: theme === "atom" ? "light" : "dark",
      loginOverlay: theme === "official",
    },
  },
  nitro: {
    alias: { "node-fetch": fileURLToPath(import.meta.resolve("node-fetch")) },
  },
  devtools: { enabled: false },
  vite: { plugins: [tailwindcss()] },
  css: [
    fileURLToPath(new URL("./app/assets/css/base.css", import.meta.url)),
    ...themeStyles.map((name) =>
      fileURLToPath(
        new URL(`./themes/${name}/app/assets/css/theme.css`, import.meta.url),
      ),
    ),
  ],
  runtimeConfig: {
    backendUrl: "http://127.0.0.1:8000",
  },
  app: {
    head: {
      title: "Atom Hotel",
      meta: [
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1, viewport-fit=cover",
        },
        { name: "theme-color", content: "#0e151c" },
        { name: "mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-capable", content: "yes" },
      ],
      link: [
        { rel: "manifest", href: "/manifest.webmanifest" },
        { rel: "apple-touch-icon", href: "/pwa/apple-touch-icon.png" },
      ],
    },
  },
  routeRules: {
    "/**": { headers: { "cache-control": "private, no-store" } },
    "/game/**": { ssr: false },
    "/draw-badge": { ssr: false },
  },
  typescript: { strict: true },
});
