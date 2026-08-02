class RegisterPage {
  visit() {
    cy.visit('/cadastrarusuarios');
  }

  fillForm({ nome, email, password, administrador = 'false' }) {
    cy.get('input[placeholder="Digite seu nome"]').clear().type(nome);
    cy.get('input[placeholder="Digite seu email"]').clear().type(email);
    cy.get('input[placeholder="Digite sua senha"]').clear().type(password);

    if (administrador === 'true') {
      cy.get('input[type="checkbox"]').check();
    }
  }

  submit() {
    cy.contains('button', 'Cadastrar').click();
  }

  assertSuccessMessage(message) {
    cy.contains(message).should('be.visible');
  }
}

module.exports = {
  RegisterPage,
};