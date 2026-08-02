const { request } = require('./apiClient');

class ProductService {
  createProduct(product, token) {
    return request({
      method: 'POST',
      path: '/produtos',
      body: product,
      token,
    });
  }

  getProductById(productId) {
    return request({
      method: 'GET',
      path: `/produtos/${productId}`,
    });
  }

  deleteProduct(productId, token, options = {}) {
    return request({
      method: 'DELETE',
      path: `/produtos/${productId}`,
      token,
      failOnStatusCode: options.failOnStatusCode,
    });
  }
}

module.exports = new ProductService();