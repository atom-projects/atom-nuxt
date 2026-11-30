import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

// A screen named after a route (for example `user-me.vue`) replaces that route's page.
// Every other route keeps its shared page inside this theme's layout.
const screensDir = fileURLToPath(new URL("./app/screens/", import.meta.url));

const screens = new Set(
  readdirSync(screensDir)
    .filter((file) => file.endsWith(".vue"))
    .map((file) => file.slice(0, -4)),
);

export default defineNuxtConfig({
  extends: ["../dusk"],
  appConfig: {
    editor: {
      fontFamily: 'Ubuntu, "Trebuchet MS", sans-serif',
      dark: { background: "#f4f8fa", text: "#1c1c1c", link: "#0f7dbc" },
      light: { background: "#f4f8fa", text: "#1c1c1c", link: "#0f7dbc" },
    },
  },
  runtimeConfig: {
    public: {
      // Overrides the hotel logo in this theme, for example with a pixel text logo.
      officialLogo: "",
      // Where players download the AIR launcher. The app popup hides the link when empty.
      officialLauncherDownload: "",
    },
  },
  // Static artwork and fonts never change per visitor, so browsers and the CDN may keep them.
  routeRules: {
    "/official/**": {
      headers: {
        "cache-control": "public, max-age=604800, stale-while-revalidate=86400",
      },
    },
    "/assets/images/**": {
      headers: {
        "cache-control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    },
  },
  hooks: {
    "pages:extend"(pages) {
      for (const page of pages) {
        if (page.name && screens.has(page.name)) {
          page.file = `${screensDir}${page.name}.vue`;
        }
      }
    },
  },
});
