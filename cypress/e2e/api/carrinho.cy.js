const userService = require('../../services/userService');
const productService = require('../../services/productService');
const cartService = require('../../services/cartService');
const { buildAdminUser, buildUser } = require('../../factories/userFactory');
const { buildProduct } = require('../../factories/productFactory');
const { buildCart } = require('../../factories/cartFactory');

describe('Cenário: produto, carrinho e cancelamento da compra na API', () => {
  let adminUserId;
  let shopperUserId;
  let adminToken;
  let shopperToken;
  let productId;

  after(() => {
    if (shopperToken) {
      cartService.cancelCart(shopperToken, { failOnStatusCode: false });
    }

    if (productId && adminToken) {
      productService.deleteProduct(productId, adminToken, { failOnStatusCode: false });
    }

    if (shopperUserId) {
      userService.deleteUser(shopperUserId, { failOnStatusCode: false });
    }

    if (adminUserId) {
      userService.deleteUser(adminUserId, { failOnStatusCode: false });
    }
  });

  it('Dado que um administrador cria um produto e um cliente monta um carrinho Quando o cliente cancela a compra Então o estoque deve ser reabastecido', () => {
    const adminUser = buildAdminUser();
    const shopperUser = buildUser();
    const product = buildProduct({ quantidade: 10 });

    userService
      .createUser(adminUser)
      .then((createAdminResponse) => {
        adminUserId = createAdminResponse.body._id;
      })
      .then(() =>
        userService.login({
          email: adminUser.email,
          password: adminUser.password,
        })
      )
      .then((loginAdminResponse) => {
        adminToken = loginAdminResponse.body.authorization;

        return productService.createProduct(product, adminToken);
      })
      .then((createProductResponse) => {
        expect(createProductResponse.status).to.eq(201);
        expect(createProductResponse.body.message).to.eq('Cadastro realizado com sucesso');
        productId = createProductResponse.body._id;

        return userService.createUser(shopperUser);
      })
      .then((createShopperResponse) => {
        shopperUserId = createShopperResponse.body._id;

        return userService.login({
          email: shopperUser.email,
          password: shopperUser.password,
        });
      })
      .then((loginShopperResponse) => {
        shopperToken = loginShopperResponse.body.authorization;

        return cartService.createCart(
          buildCart([{ idProduto: productId, quantidade: 2 }]),
          shopperToken
        );
      })
      .then((createCartResponse) => {
        expect(createCartResponse.status).to.eq(201);
        expect(createCartResponse.body.message).to.eq('Cadastro realizado com sucesso');

        return productService.getProductById(productId);
      })
      .then((productAfterCartResponse) => {
        expect(productAfterCartResponse.status).to.eq(200);
        expect(productAfterCartResponse.body.quantidade).to.eq(8);

        return cartService.cancelCart(shopperToken);
      })
      .then((cancelCartResponse) => {
        expect(cancelCartResponse.status).to.eq(200);
        expect(cancelCartResponse.body.message).to.eq('Registro excluído com sucesso. Estoque dos produtos reabastecido');

        return productService.getProductById(productId);
      })
      .then((productRestoredResponse) => {
        expect(productRestoredResponse.status).to.eq(200);
        expect(productRestoredResponse.body.quantidade).to.eq(10);
      });
  });
});