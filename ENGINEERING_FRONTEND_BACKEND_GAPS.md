# Lacunas de Backend para Integração

O clone contém frontend e snapshots frontend; nenhum serviço backend foi localizado. Antes de integrar módulos:

1. Fornecer repositório/artefato correto do backend e revisão OpenAPI atualizada.
2. Confirmar autenticação, sessão segura (preferência cookie HttpOnly), logout, expiração, CSRF/CORS e autorização/ownership.
3. Confirmar health check e schema de `GET /metrics`, unidades e timestamp.
4. Expor contratos documentados para account, market/context, AI/model registry/decisions, portfolio/ledger/positions, orders/execution/reconciliation e risk gates.
5. Documentar exchange testnet, Credential Vault/KMS, permissões, estado de conexão e fluxo de validação sem devolver segredos.
6. Determinar se há WebSocket; entregar URL, auth, eventos, sequência/timestamp, reconexão e estratégia de sincronização REST.
7. Fornecer evidência backend B10/B11 para bloqueio de autonomia, 0/6 modelos elegíveis, testnet e mainnet não autorizada. Nenhuma dessas condições deve ser inventada no cliente.
8. Definir respostas de erro, rate limits e política de retry. Mutations financeiras devem ser idempotentes e nunca repetidas cegamente.
9. Disponibilizar ambiente de teste seguro e identidade de usuário com dados não financeiros/sandbox para integração.

Até isso ocorrer, login, chaves, ordens e módulos financeiros permanecem bloqueados; valores que o servidor não forneça são exibidos como indisponíveis.