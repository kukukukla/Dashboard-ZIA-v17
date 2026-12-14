# Preparação para teste de compatibilidade com o Backend

O frontend agora aceita configurar a URL e os caminhos de health/métricas sem editar código. Os defaults (`http://localhost:8000`, `/`, `/metrics`) são candidatos herdados do snapshot frontend; não representam contratos confirmados.

## Configuração
Copie `.env.example` para `.env.local` e preencha `VITE_API_URL`, `VITE_HEALTH_ENDPOINT` e `VITE_METRICS_ENDPOINT` com valores confirmados no backend correto. Se a rota de métricas exigir autenticação bearer, `BACKEND_TEST_BEARER_TOKEN` pode ser fornecido apenas no ambiente local ou em `.env.local`, que não deve ser commitado. Nunca inclua chaves de exchange. `VITE_METRICS_REQUIRED_FIELDS` permite testar campos obrigatórios, após obter o schema real.

## Execução
Execute `npm run test:backend-compatibility`. O script envia somente GET para as duas rotas configuradas, valida status HTTP e resposta JSON objeto, lista apenas nomes das chaves e não imprime os valores financeiros recebidos. Se os campos obrigatórios forem configurados, também valida sua presença. O timeout padrão é 8 segundos, ajustável com `BACKEND_TEST_TIMEOUT_MS`.

Um resultado aprovado valida apenas alcance, CORS/TLS no contexto da máquina e forma JSON mínima. Não valida autenticação ponta a ponta, autorização por usuário, semântica dos dados, segurança financeira, performance nem prontidão de produção. A aprovação requer executar o teste contra o repositório/ambiente Backend correto e comparar os schemas com a documentação/API real.

## Estado desta entrega
O teste automatizado está preparado, mas não foi executado contra Backend real porque o usuário ainda não informou o repositório/branch/URL correto. Nenhuma requisição de mutação, ordem ou exchange é enviada pelo script.