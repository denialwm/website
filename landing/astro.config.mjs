import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://denialwm.org",
  output: "static",
  build: {
    format: "directory",
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "zh-cn"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
