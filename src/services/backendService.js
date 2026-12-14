import axios from 'axios';

const baseURL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '');
const healthEndpoint = import.meta.env.VITE_HEALTH_ENDPOINT || '/';
const metricsEndpoint = import.meta.env.VITE_METRICS_ENDPOINT || '/metrics';

const client = axios.create({
  baseURL,
  timeout: 10000,
  headers: { Accept: 'application/json' },
  withCredentials: true
});

function normalizeError(error) {
  if (axios.isCancel(error) || error.code === 'ERR_CANCELED') return error;
  const status = error.response?.status;
  if (status === 401 || status === 403) {
    return new Error('A API recusou a consulta. Verifique a sessão e as permissões.');
  }
  if (status) return new Error(`Backend respondeu com HTTP ${status}.`);
  if (error.code === 'ECONNABORTED') return new Error('Tempo limite excedido ao consultar o backend.');
  return new Error('Backend indisponível ou inacessível. Confirme a URL e a conectividade.');
}

async function get(path, config) {
  try {
    const response = await client.get(path, config);
    return response.data;
  } catch (error) {
    throw normalizeError(error);
  }
}

// Estas duas leituras estão descritas no cliente incluído no snapshot do repositório.
// A implementação do servidor não está versionada aqui; valide o contrato no backend.
export const backendService = {
  baseURL,
  healthEndpoint,
  metricsEndpoint,
  health: (config) => get(healthEndpoint, config),
  metrics: (config) => get(metricsEndpoint, config)
};

export function isMetricsPayload(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
