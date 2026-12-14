# Contratos de API — estado da evidência

## Base URL
`VITE_API_URL`; default local `http://localhost:8000` obtido do serviço API TypeScript incluído no snapshot frontend. Não é configuração confirmada pelo servidor.

## Leituras candidatas encontradas no snapshot
| Método/caminho | Uso descrito no frontend | Estado |
|---|---|---|
| `GET /` | Health check; esperado `{ status: string }` | Contrato do cliente encontrado; rota backend não verificada |
| `GET /metrics` | Métricas: `uptime_seconds`, `total_trades`, `successful_trades`, `failed_trades`, `win_rate`, `total_pnl`, `timestamp` | Contrato do cliente encontrado; rota/backend/schema não verificados |

O frontend renderiza os seis campos de negócio como recebidos, sem converter valores financeiros nem completar ausências. `timestamp` não é exibido porque unidade/semântica não estão confirmadas.

## Contratos não implementados
Login/registro/refresh/logout; account; market/context; modelos e decisão; portfolio/positions/ledger; orders/execution/OCO/reconciliation; risk/G1–G12; exchange/credentials; worker/system health detalhado; WebSocket. O arquivo anterior continha rotas presumidas, mas nenhum servidor para validá-las.

## Dependências necessárias para fechar o contrato
Disponibilizar backend ou OpenAPI com schemas, autenticação e autorização, CORS/CSRF, códigos de erro, semântica de saúde, unidades de métricas, rate limits e owner scope. Não reativar mutations financeiras com base apenas em código de frontend.