const { createSuffix } = require('./utils');

function buildProduct(overrides = {}) {
  const suffix = createSuffix();

  return {
    nome: `Produto QA ${suffix}`,
    preco: 100,
    descricao: `Produto criado para teste ${suffix}`,
    quantidade: 10,
    ...overrides,
  };
}

module.exports = {
  buildProduct,
};