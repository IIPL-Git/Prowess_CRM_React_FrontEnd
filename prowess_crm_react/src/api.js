// ─────────────────────────────────────────────────────────────
//  api.js : single place that talks to the ASP.NET Core Web API
// ─────────────────────────────────────────────────────────────
//  1. Set your backend URL below (or in .env as REACT_APP_API_BASE_URL).
//  2. In any component:  import api, { BASE_URL } from '../api';
//  3. Call it:
//       const leads = await api.get('/leads', { status: 'New', page: 1 });
//       const lead  = await api.post('/leads', { name: 'Acme', mobile: '98200...' });
//       await api.put(`/leads/${id}`, lead);
//       await api.del(`/leads/${id}`);
//       await api.upload('/leads/import', file);
// ─────────────────────────────────────────────────────────────

// >>> CHANGE THIS to your ASP.NET Core API root (include /api if your controllers use it).
// .env value wins; the string after || is the fallback.
export const BASE_URL = (process.env.REACT_APP_API_BASE_URL || 'http://localhost:5176').replace(/\/+$/, '');

const TOKEN_KEY = 'prowess.crm.token';
const TIMEOUT_MS = 30000;

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status; // HTTP status, 0 = network error / timeout
    this.data = data;     // parsed error body (ASP.NET ProblemDetails / ModelState)
  }
}

// ── token (JWT bearer) ──────────────────────────────────────
export const getToken = () => {
  try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; }
};
export const setToken = t => {
  try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
};

// Called when the API answers 401 (token missing or expired). Set it from your login screen.
let onUnauthorized = null;
export const setUnauthorizedHandler = fn => { onUnauthorized = fn; };

const qs = params => {
  if (!params) return '';
  const u = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return;
    if (Array.isArray(v)) v.forEach(x => u.append(k, x)); else u.append(k, v);
  });
  const s = u.toString();
  return s ? '?' + s : '';
};

// Pulls a readable message out of ASP.NET Core error bodies.
const messageFrom = (data, status) => {
  if (data && typeof data === 'object') {
    if (data.errors && typeof data.errors === 'object') {          // ValidationProblemDetails
      const first = Object.values(data.errors).flat()[0];
      if (first) return String(first);
    }
    if (data.detail) return data.detail;                           // ProblemDetails
    if (data.title) return data.title;
    if (data.message) return data.message;
  }
  if (typeof data === 'string' && data) return data;
  return 'Request failed (' + status + ')';
};

async function request(method, path, { params, body, headers, isForm, signal } = {}) {
  const url = BASE_URL + (path.startsWith('/') ? path : '/' + path) + qs(params);
  const h = { Accept: 'application/json', ...(headers || {}) };
  const token = getToken();
  if (token) h.Authorization = 'Bearer ' + token;
  if (body !== undefined && !isForm) h['Content-Type'] = 'application/json';

  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  if (signal) signal.addEventListener('abort', () => ctl.abort());

  let res;
  try {
    res = await fetch(url, {
      method,
      headers: h,
      body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
      signal: ctl.signal,
    });
  } catch (e) {
    throw new ApiError(e.name === 'AbortError' ? 'Request timed out' : 'Cannot reach the server', 0, null);
  } finally {
    clearTimeout(timer);
  }

  if (res.status === 204) return null;
  const ct = res.headers.get('content-type') || '';
  const data = ct.includes('json') ? await res.json().catch(() => null) : await res.text().catch(() => '');

  if (!res.ok) {
    if (res.status === 401 && onUnauthorized) onUnauthorized();
    throw new ApiError(messageFrom(data, res.status), res.status, data);
  }
  return data;
}

const api = {
  get: (path, params, opts) => request('GET', path, { params, ...opts }),
  post: (path, body, opts) => request('POST', path, { body: body === undefined ? {} : body, ...opts }),
  put: (path, body, opts) => request('PUT', path, { body: body === undefined ? {} : body, ...opts }),
  patch: (path, body, opts) => request('PATCH', path, { body: body === undefined ? {} : body, ...opts }),
  del: (path, params, opts) => request('DELETE', path, { params, ...opts }),
  // multipart upload: api.upload('/leads/import', file, 'file', { source: 'csv' })
  upload: (path, file, field = 'file', extra) => {
    const fd = new FormData();
    fd.append(field, file);
    if (extra) Object.entries(extra).forEach(([k, v]) => fd.append(k, v));
    return request('POST', path, { body: fd, isForm: true });
  },
  // file download (Excel/PDF): returns a Blob
  async download(path, params) {
    const h = {};
    const token = getToken();
    if (token) h.Authorization = 'Bearer ' + token;
    const res = await fetch(BASE_URL + path + qs(params), { headers: h });
    if (!res.ok) throw new ApiError('Download failed (' + res.status + ')', res.status, null);
    return res.blob();
  },

  // ── auth: adjust the paths/fields to match your AuthController ──
  async login(userName, password) {
    const r = await request('POST', '/auth/login', { body: { userName, password } });
    if (r && r.token) setToken(r.token);
    return r;
  },
  logout() { setToken(''); },
};

export default api;
