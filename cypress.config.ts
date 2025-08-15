import { defineConfig } from "cypress";

export default defineConfig({
  viewportHeight: 867,
  viewportWidth: 634,
  e2e: {
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
