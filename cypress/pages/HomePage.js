class HomePage {
  assertLoaded() {
    cy.url().should('include', '/home');
    cy.contains('Serverest Store').should('be.visible');
    cy.contains('Produtos').should('be.visible');
  }

  assertDefaultProductsVisible() {
    cy.contains('Logitech MX Vertical').should('be.visible');
    cy.contains('Samsung 60 polegadas').should('be.visible');
  }
}

module.exports = {
  HomePage,
};