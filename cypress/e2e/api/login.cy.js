const userService = require('../../services/userService');
const { buildUser } = require('../../factories/userFactory');

describe('Cenário: autenticação de usuário na API', () => {
  let userId;

  it('Dado que existe um usuário cadastrado Quando ele envia as credenciais corretas Então deve receber a autenticação com sucesso', () => {
    const user = buildUser();

    userService
      .createUser(user)
      .then((createResponse) => {
        userId = createResponse.body._id;
      })
      .then(() =>
        userService.login({
          email: user.email,
          password: user.password,
        })
      )
      .then((loginResponse) => {
        expect(loginResponse.status).to.eq(200);
        expect(loginResponse.body.message).to.eq('Login realizado com sucesso');
        expect(loginResponse.body.authorization).to.match(/^Bearer\s.+/);
      });
  });

  after(() => {
    if (userId) {
      return userService.deleteUser(userId, { failOnStatusCode: false });
    }

    return undefined;
  });
});