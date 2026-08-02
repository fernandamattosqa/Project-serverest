const { defineConfig } = require('cypress');

function normalizeUrl(value) {
  return value.replace(/\/+$/, '');
}

const defaultBaseUrl = 'https://front.serverest.dev';
const defaultApiUrl = 'https://serverest.dev';

module.exports = defineConfig({
  e2e: {
    baseUrl: normalizeUrl(process.env.BASE_URL || process.env.CYPRESS_BASE_URL || defaultBaseUrl),
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 8000,
    retries: {
      runMode: 1,
      openMode: 0,
    },
    env: {
      apiUrl: normalizeUrl(process.env.API_URL || process.env.CYPRESS_API_URL || defaultApiUrl),
    },
    setupNodeEvents(on, config) {
      return config;
    },
  },
});