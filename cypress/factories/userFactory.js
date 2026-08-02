const { createSuffix } = require('./utils');

function buildUser(overrides = {}) {
  const suffix = createSuffix();

  return {
    nome: `QA User ${suffix}`,
    email: `qa.user.${suffix}@qa.com`,
    password: 'Teste@123',
    administrador: 'false',
    ...overrides,
  };
}

function buildAdminUser(overrides = {}) {
  const suffix = createSuffix();

  return {
    nome: `QA Admin ${suffix}`,
    email: `qa.admin.${suffix}@qa.com`,
    password: 'Teste@123',
    administrador: 'true',
    ...overrides,
  };
}

module.exports = {
  buildUser,
  buildAdminUser,
};