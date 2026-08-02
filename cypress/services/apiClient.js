function request({ method, path, body, token, failOnStatusCode = true }) {
  const headers = token ? { Authorization: token } : {};
  const apiUrl = (Cypress.env('apiUrl') || 'https://serverest.dev').replace(/\/+$/, '');

  return cy.request({
    method,
    url: `${apiUrl}${path}`,
    body,
    headers,
    failOnStatusCode,
  });
}

module.exports = {
  request,
};