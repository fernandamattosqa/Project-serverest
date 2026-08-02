const { RegisterPage } = require('../../pages/RegisterPage');
const { LoginPage } = require('../../pages/LoginPage');
const { HomePage } = require('../../pages/HomePage');
const { buildUser } = require('../../factories/userFactory');

describe('Frontend - Login com sucesso', () => {
  const registerPage = new RegisterPage();
  const loginPage = new LoginPage();
  const homePage = new HomePage();

  it('deve permitir login após o cadastro', () => {
    const user = buildUser();

    registerPage.visit();
    registerPage.fillForm(user);
    registerPage.submit();
    registerPage.assertSuccessMessage('Cadastro realizado com sucesso');

    loginPage.visit();
    loginPage.fillForm(user);
    loginPage.submit();

    homePage.assertLoaded();
    homePage.assertDefaultProductsVisible();
  });
});