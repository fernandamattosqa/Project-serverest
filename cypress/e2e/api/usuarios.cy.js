const userService = require('../../services/userService');
const { buildUser } = require('../../factories/userFactory');

describe('Cenário: cadastro e consulta de usuário na API', () => {
  let userId;

  it('Dado que um usuário é cadastrado Quando a API consulta o ID Então deve retornar os dados cadastrados', () => {
    const user = buildUser();

    userService
      .createUser(user)
      .then((createResponse) => {
        expect(createResponse.status).to.eq(201);
        expect(createResponse.body.message).to.eq('Cadastro realizado com sucesso');
        expect(createResponse.body._id).to.be.a('string');

        userId = createResponse.body._id;

        return userService.getUserById(userId).then((getResponse) => {
          expect(getResponse.status).to.eq(200);
          expect(getResponse.body).to.include({
            nome: user.nome,
            email: user.email,
            password: user.password,
            administrador: user.administrador,
            _id: userId,
          });
        });
      });
  });

  after(() => {
    if (userId) {
      return userService.deleteUser(userId, { failOnStatusCode: false });
    }

    return undefined;
  });
});