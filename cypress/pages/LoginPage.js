class LoginPage {
  visit() {
    cy.visit('/login');
  }

  fillForm({ email, password }) {
    cy.get('input[placeholder="Digite seu email"]').clear().type(email);
    cy.get('input[placeholder="Digite sua senha"]').clear().type(password);
  }

  submit() {
    cy.contains('button', 'Entrar').click();
  }

  assertErrorMessage(message) {
    cy.contains(message).should('be.visible');
  }
}

module.exports = {
  LoginPage,
};