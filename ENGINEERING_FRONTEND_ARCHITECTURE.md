# Arquitetura Frontend — ZIA

## Estado atual
React 18 + Vite 5, componentes JSX sem TypeScript. O contexto de autenticação envolve o app, a página Dashboard compõe Header/Sidebar/MainContent e o serviço `src/services/backendService.js` centraliza a URL, timeout, `withCredentials`, erros e leituras REST.

## Fluxo de dados implementado
`Dashboard` → `backendService.health()` (`GET /`) e `backendService.metrics()` (`GET /metrics`) → renderização dos campos do snapshot. A tela atualiza a cada 30 segundos e oferece atualização manual. O cliente não calcula métricas financeiras.

## Fonte/configuração
`VITE_API_URL` configura a URL base; `.env.example` fornece localhost:8000, valor encontrado no snapshot frontend aninhado. A porta e as rotas ainda precisam ser confirmadas pelo backend.

## Segurança / modos
Sem ordens, chamadas a exchanges, chaves, trading autônomo, WebSocket ou mainnet. Login está bloqueado até o backend fornecer mecanismo de sessão verificável. Ausência de autenticação significa que as leituras GET não são adequadas para expor dados privados em deploy; não publicar como sistema operacional.

## Próximas fronteiras
Depois de receber o backend/OpenAPI: autenticação segura (preferir cookie HttpOnly/Secure/SameSite), cliente tipado/validação de schema, contratos separados por módulo, controles de autorização server-side, observabilidade e testes de integração. Não introduzir endpoints até confrontá-los com código OpenAPI/servidor.