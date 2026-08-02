const { LoginPage } = require('../pages/LoginPage');
const { RegisterPage } = require('../pages/RegisterPage');
const { HomePage } = require('../pages/HomePage');

Cypress.Commands.add('pages', () => ({
  loginPage: new LoginPage(),
  registerPage: new RegisterPage(),
  homePage: new HomePage(),
}));