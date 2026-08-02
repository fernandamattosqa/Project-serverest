const { LoginPage } = require('../../pages/LoginPage');

describe('Frontend - Login inválido', () => {
  const loginPage = new LoginPage();

  it('deve exibir mensagem de erro com credenciais inválidas', () => {
    loginPage.visit();
    loginPage.fillForm({
      email: 'usuario.inexistente@qa.com',
      password: 'senhaerrada',
    });
    loginPage.submit();

    loginPage.assertErrorMessage('Email e/ou senha inválidos');
  });
});