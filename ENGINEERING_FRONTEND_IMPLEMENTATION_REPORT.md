# Relatório de Implementação Frontend

## Alterações
- `src/pages/Dashboard.jsx`: remove métricas fixas e chama leituras REST com cancelamento ao desmontar, refresh periódico/manual e estados de falha.
- `src/services/backendService.js`: cliente HTTP central, `VITE_API_URL`, timeout, credenciais via cookie e mensagens de erro sem revelar stacktrace.
- `src/components/MainContent.jsx` e CSS: métricas do payload descrito no snapshot; campos ausentes aparecem como “Indisponível”; estado e atualização apresentados.
- `src/context/AuthContext.jsx` e `src/pages/Login.jsx`: removido envio de credenciais e armazenamento de token local; login é explicitamente bloqueado enquanto não houver contrato backend.
- Removidos `ExchangeMenu`, `exchangeService`, axiosConfig e CSS que submetiam chaves a endpoints não verificados. Aviso informa a indisponibilidade.
- `.env.example` documenta a variável de URL.
- Rotas health/métricas são configuráveis, e `scripts/check-backend-compatibility.mjs` oferece smoke test somente GET; comando `npm run test:backend-compatibility`.

## Integração
As rotas GET `/` e `/metrics` e os campos de métricas foram encontrados em cliente frontend dentro do snapshot do repositório; não são rotas verificadas contra código servidor. Nenhuma rota de autenticação, exchange ou trading foi exercida.

## Testes
`npm install --no-audit --no-fund` e `npm run build` concluíram com sucesso (Vite transformou 103 módulos e gerou `dist`). `node --check` passou e o smoke test passou contra servidor local mock, apenas para verificar o harness. `git diff --check` também passou. Não houve teste E2E nem teste com backend real. Consulte `ENGINEERING_FRONTEND_TEST_EVIDENCE.json`.
