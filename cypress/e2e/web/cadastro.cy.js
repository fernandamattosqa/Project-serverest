const { RegisterPage } = require('../../pages/RegisterPage');
const { buildUser } = require('../../factories/userFactory');

describe('Cenário: cadastro de usuário no frontend', () => {
  const registerPage = new RegisterPage();

  it('Dado que o visitante acessa o formulário de cadastro Quando preenche os dados Então o usuário deve ser cadastrado com sucesso', () => {
    const user = buildUser();

    registerPage.visit();
    registerPage.fillForm(user);
    registerPage.submit();
    registerPage.assertSuccessMessage('Cadastro realizado com sucesso');
  });
});