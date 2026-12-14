import React, { useCallback, useEffect, useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import MainContent from '../components/MainContent';
import { useAuth } from '../context/AuthContext';
import { backendService, isMetricsPayload } from '../services/backendService';
import '../styles/Dashboard.css';

function Dashboard() {
  const { logout, user } = useAuth();
  const [metrics, setMetrics] = useState(null);
  const [health, setHealth] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadDashboard = useCallback(async (signal) => {
    setIsLoading(true);
    setError('');
    const [healthResult, metricsResult] = await Promise.allSettled([
      backendService.health({ signal }),
      backendService.metrics({ signal })
    ]);

    if (signal?.aborted) return;
    setHealth(healthResult.status === 'fulfilled' ? healthResult.value : null);
    setMetrics(metricsResult.status === 'fulfilled' && isMetricsPayload(metricsResult.value)
      ? metricsResult.value : null);
    const failures = [healthResult, metricsResult].filter((result) => result.status === 'rejected');
    if (failures.length) setError(failures.map((result) => result.reason.message).join(' '));
    setLastUpdated(new Date());
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadDashboard(controller.signal);
    const timer = window.setInterval(() => loadDashboard(), 30000);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [loadDashboard]);

  const healthStatus = health && typeof health === 'object'
    ? (health.status ?? health.health ?? 'Resposta recebida')
    : health !== null ? 'Resposta recebida' : 'Indisponível';

  return (
    <div className="dashboard">
      <Header onLogout={logout} userName={user?.name || user?.email || 'Usuário'} />
      <div className="dashboard-container">
        <Sidebar />
        <div className="dashboard-content">
          <MainContent metrics={metrics} healthStatus={healthStatus} isLoading={isLoading}
            error={error} lastUpdated={lastUpdated} onRefresh={() => loadDashboard()} />
          <section className="integration-notice" aria-labelledby="exchange-integration-title">
            <h2 id="exchange-integration-title">Integração com exchange indisponível</h2>
            <p>O repositório não contém rotas do backend nem comprovação de Credential Vault/KMS. O envio de chaves foi desabilitado para evitar exposição de credenciais.</p>
            <p>Não há operações de trading, ordens ou acesso direto à exchange nesta interface.</p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
