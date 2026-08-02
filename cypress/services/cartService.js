const { request } = require('./apiClient');

class CartService {
  createCart(cart, token) {
    return request({
      method: 'POST',
      path: '/carrinhos',
      body: cart,
      token,
    });
  }

  getCartById(cartId) {
    return request({
      method: 'GET',
      path: `/carrinhos/${cartId}`,
    });
  }

  cancelCart(token, options = {}) {
    return request({
      method: 'DELETE',
      path: '/carrinhos/cancelar-compra',
      token,
      failOnStatusCode: options.failOnStatusCode,
    });
  }
}

module.exports = new CartService();