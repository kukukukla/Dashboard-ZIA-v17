# Revisão de Segurança Frontend

## Corrigido nesta implementação
- Removidos valores fictícios no painel.
- Removido armazenamento frontend do bearer token e envio de senha à rota presumida; formulário de login informa bloqueio e não coleta credenciais.
- Removidos campos e chamadas que enviavam API Key/Secret a endpoints não auditáveis.
- Sem acesso direto a exchange, submissão de ordem, override de risco ou controle autônomo.
- Erros REST são apresentados de forma limitada; timeout de 10 segundos; `withCredentials` habilitado para futuro uso de cookie.

## Bloqueadores críticos
- O servidor não está incluído. Não há como revisar autorização, cookies HttpOnly/Secure/SameSite, CSRF, CORS, rate limiting, ownership, armazenamento/KMS ou exposição de dados.
- Leituras GET candidatas não têm autenticação comprovada. Se retornarem dados privados, mantê-las fora de ambiente publicamente acessível até haver sessão e autorização server-side.
- `VITE_API_URL` é configuração de cliente; nunca colocar segredo nela. HTTPS é obrigatório fora do desenvolvimento local.
- A origem do snapshot deve ser comparada com a versão backend alvo antes do uso; nome do repositório/classe front não prova compatibilidade.

## Recomendação
Não publicar como dashboard operacional e não inserir credenciais. Reintegrar login, exchange e trading somente depois de revisar implementação backend e obter autorização explícita para qualquer mutação financeira.