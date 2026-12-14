import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

function loadEnvFile(file) {
  if (!existsSync(file)) return;
  for (const rawLine of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const match = line.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!match || process.env[match[1]] !== undefined) continue;
    let value = match[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    process.env[match[1]] = value;
  }
}

loadEnvFile(resolve('.env.local'));
loadEnvFile(resolve('.env'));

const baseUrl = process.env.VITE_API_URL;
if (!baseUrl) {
  console.error('Defina VITE_API_URL no ambiente ou em .env/.env.local antes do teste.');
  process.exit(2);
}

const endpoints = [
  ['health', process.env.VITE_HEALTH_ENDPOINT || '/'],
  ['metrics', process.env.VITE_METRICS_ENDPOINT || '/metrics']
];
const timeoutMs = Number(process.env.BACKEND_TEST_TIMEOUT_MS || 8000);
const token = process.env.BACKEND_TEST_BEARER_TOKEN;
const requiredMetricFields = (process.env.VITE_METRICS_REQUIRED_FIELDS || '')
  .split(',').map((field) => field.trim()).filter(Boolean);
const base = `${baseUrl.replace(/\/$/, '')}/`;
let failed = false;

for (const [name, endpoint] of endpoints) {
  const normalizedEndpoint = endpoint.replace(/^\/+/, '');
  const url = new URL(normalizedEndpoint, base);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const headers = { Accept: 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const started = Date.now();

  try {
    const response = await fetch(url, { method: 'GET', headers, signal: controller.signal });
    const duration = Date.now() - started;
    const bodyText = await response.text();
    let body;
    try { body = bodyText ? JSON.parse(bodyText) : null; } catch { body = null; }

    if (!response.ok) {
      failed = true;
      console.error(`[${name}] HTTP ${response.status} em ${duration}ms — ${url.pathname}`);
      continue;
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      failed = true;
      console.error(`[${name}] resposta não é um objeto JSON em ${duration}ms — ${url.pathname}`);
      continue;
    }
    if (name === 'metrics') {
      const missing = requiredMetricFields.filter((field) => !(field in body));
      if (missing.length) {
        failed = true;
        console.error(`[metrics] campos esperados ausentes: ${missing.join(', ')}; chaves recebidas: ${Object.keys(body).join(', ') || '(nenhuma)'}`);
        continue;
      }
      console.log(`[metrics] HTTP ${response.status} em ${duration}ms — JSON válido; chaves: ${Object.keys(body).join(', ') || '(nenhuma)'}`);
    } else {
      console.log(`[health] HTTP ${response.status} em ${duration}ms — JSON válido; chaves: ${Object.keys(body).join(', ') || '(nenhuma)'}`);
    }
  } catch (error) {
    failed = true;
    const reason = error.name === 'AbortError' ? `timeout após ${timeoutMs}ms` : 'conexão indisponível ou falha de CORS/TLS';
    console.error(`[${name}] ${reason} — ${url.origin}${url.pathname}`);
  } finally {
    clearTimeout(timeout);
  }
}

if (failed) {
  console.error('Smoke test de compatibilidade falhou. Verifique URL, rotas, CORS, autenticação e schemas. Nenhuma mutation foi enviada.');
  process.exit(1);
}
console.log('Smoke test passou para as duas leituras configuradas. Isso valida apenas HTTP/JSON e campos opcionais, não autenticação completa nem segurança de produção.');
