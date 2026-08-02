# ServeRest Cypress Challenge

Projeto em JavaScript com Cypress para atender ao desafio técnico de QA do ServeRest.

## O que está incluído

- 3 cenários E2E no frontend
- 3 cenários de API com camada de services
- Page Object Model no fluxo web
- Factory de dados para massa dinâmica
- Configuração de CI/CD com GitHub Actions

## Estrutura

```text
cypress/
  e2e/
    api/
    web/
  factories/
  pages/
  services/
  support/
.github/workflows/
```

## Como executar

1. Instale as dependências:

```bash
npm install
```

2. Execute tudo:

```bash
npm test
```

3. Execute apenas o frontend:

```bash
npm run test:web
```

4. Execute apenas a API:

```bash
npm run test:api
```

5. Abra o Cypress em modo interativo:

```bash
npm run cy:open
```

## Cenários entregues

### Frontend

- Cadastro de usuário com sucesso
- Login com sucesso após cadastro
- Login inválido com mensagem de erro

### API

- Cadastro de usuário e consulta por ID
- Login de usuário com token Bearer
- Fluxo de admin, produto e carrinho com limpeza da massa

## CI/CD

O workflow `Pipeline de Testes E2E` em `.github/workflows/cypress.yml` executa as suítes de API e frontend no GitHub Actions com `npm ci`, `npx cypress verify`, `npm run test:api` e `npm run test:web`. Em caso de falha, os screenshots e vídeos do Cypress são enviados como artefatos.