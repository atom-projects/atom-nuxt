import { fileURLToPath } from "node:url";

// Routes this theme restyles. Every other route keeps the Dusk page.
const screens: Record<string, string> = {
  index: "LandingScreen.vue",
  "register-referral": "RegisterScreen.vue",
};

export default defineNuxtConfig({
  extends: ["../dusk"],
  runtimeConfig: {
    public: {
      // Overrides the hotel logo, for example with a Habbo-style text logo.
      officialLogo: "",
    },
  },
  hooks: {
    "pages:extend"(pages) {
      for (const page of pages) {
        const screen = page.name && screens[page.name];

        if (screen) {
          page.file = fileURLToPath(
            new URL(`./app/screens/${screen}`, import.meta.url),
          );
        }
      }
    },
  },
});
