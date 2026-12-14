import React from 'react';
import '../styles/MainContent.css';

const fields = [
  ['Tempo ativo', 'uptime_seconds', (value) => `${value} s`],
  ['Total de operações', 'total_trades', String],
  ['Operações bem-sucedidas', 'successful_trades', String],
  ['Operações com falha', 'failed_trades', String],
  ['Taxa de sucesso', 'win_rate', String],
  ['P&L total', 'total_pnl', String]
];

function display(value, format) {
  if (value === null || value === undefined || value === '') return 'Indisponível';
  return format(value);
}

function MainContent({ metrics, healthStatus, isLoading, error, lastUpdated, onRefresh }) {
  return (
    <main className="main-content">
      <div className="content-header">
        <div>
          <h2>Visão geral do backend</h2>
          <p>Dados obtidos da API; nenhum valor é calculado ou simulado no navegador.</p>
        </div>
        <button type="button" className="refresh-button" onClick={onRefresh} disabled={isLoading}>
          {isLoading ? 'Atualizando…' : 'Atualizar'}
        </button>
      </div>

      <section className="backend-status" aria-live="polite">
        <span className={`status-indicator ${healthStatus === 'Indisponível' ? 'status-offline' : 'status-online'}`} />
        <span>Backend: <strong>{healthStatus}</strong></span>
        <span>Última consulta: {lastUpdated ? lastUpdated.toLocaleTimeString() : 'Ainda não consultado'}</span>
      </section>

      {error && <div className="backend-error" role="alert">
        <strong>Falha de integração.</strong> {error}
        <p>Confirme VITE_API_URL, VITE_HEALTH_ENDPOINT e VITE_METRICS_ENDPOINT contra as rotas do servidor.</p>
      </div>}

      {isLoading && !metrics ? <div className="loading" role="status">Consultando backend…</div> : (
        <div className="cards-grid">
          {fields.map(([title, key, formatter]) => (
            <article className="metric-card" key={key}>
              <h3>{title}</h3>
              <p className="metric-value">{display(metrics?.[key], formatter)}</p>
            </article>
          ))}
        </div>
      )}

      <section className="content-section">
        <h3>Contrato e limitações</h3>
        <p>O snapshot frontend anexado ao repositório descreve os campos exibidos acima. O código do servidor não está presente, portanto a existência e o formato real das rotas ainda precisam ser confirmados.</p>
        <p>Autenticação, posições, ordens, decisões de IA, gates de risco, persistência e WebSocket não são presumidos como disponíveis.</p>
      </section>
    </main>
  );
}

export default MainContent;
