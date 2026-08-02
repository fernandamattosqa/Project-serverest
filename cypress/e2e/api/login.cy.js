const userService = require('../../services/userService');
const { buildUser } = require('../../factories/userFactory');

describe('API - Login', () => {
  let userId;

  it('deve autenticar um usuário com sucesso', () => {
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