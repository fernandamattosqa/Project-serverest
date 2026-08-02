const { request } = require('./apiClient');

class UserService {
  createUser(user) {
    return request({
      method: 'POST',
      path: '/usuarios',
      body: user,
    });
  }

  login(credentials) {
    return request({
      method: 'POST',
      path: '/login',
      body: credentials,
    });
  }

  getUserById(userId) {
    return request({
      method: 'GET',
      path: `/usuarios/${userId}`,
    });
  }

  deleteUser(userId, options = {}) {
    return request({
      method: 'DELETE',
      path: `/usuarios/${userId}`,
      failOnStatusCode: options.failOnStatusCode,
    });
  }
}

module.exports = new UserService();