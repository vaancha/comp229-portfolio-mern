import { defineConfig } from "cypress";

export default defineConfig({
  video: true,
  e2e: {
    baseUrl: "http://localhost:5173",
    viewportWidth: 1400,
    viewportHeight: 900,
    supportFile: false,
  },
});
