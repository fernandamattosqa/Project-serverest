const { LoginPage } = require('../../pages/LoginPage');

describe('Cenário: login inválido no frontend', () => {
  const loginPage = new LoginPage();

  it('Dado que o visitante acessa a tela de login Quando informa credenciais inválidas Então deve ver a mensagem de erro', () => {
    loginPage.visit();
    loginPage.fillForm({
      email: 'usuario.inexistente@qa.com',
      password: 'senhaerrada',
    });
    loginPage.submit();

    loginPage.assertErrorMessage('Email e/ou senha inválidos');
  });
});