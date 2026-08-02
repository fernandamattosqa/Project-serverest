const { RegisterPage } = require('../../pages/RegisterPage');
const { buildUser } = require('../../factories/userFactory');

describe('Frontend - Cadastro de usuário', () => {
  const registerPage = new RegisterPage();

  it('deve cadastrar um novo usuário com sucesso', () => {
    const user = buildUser();

    registerPage.visit();
    registerPage.fillForm(user);
    registerPage.submit();
    registerPage.assertSuccessMessage('Cadastro realizado com sucesso');
  });
});