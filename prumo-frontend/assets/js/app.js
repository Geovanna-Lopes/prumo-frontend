/* Prumo — utilitários compartilhados (API, sessão, modais, navegação, PWA). */
const API = window.PRUMO_CONFIG.API_URL;
const token = () => localStorage.getItem('prumo_token');
const user = () => { try { return JSON.parse(localStorage.getItem('prumo_user') || 'null'); } catch { return null; } };
const authHeaders = () => (token() ? { Authorization: `Bearer ${token()}` } : {});

async function api(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...authHeaders(), ...(options.headers || {}) } });
  } catch {
    throw new Error(navigator.onLine ? 'Não foi possível falar com o servidor. Tente novamente.' : 'Você está sem conexão com a internet.');
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token() && ['TOKEN_INVALIDO', 'TOKEN_AUSENTE'].includes(data.erro)) {
    logout(true);
    throw new Error('Sua sessão expirou. Entre novamente.');
  }
  if (!res.ok) throw new Error(data.mensagem || 'Não foi possível concluir a operação.');
  return data;
}

function toast(message, error = false) {
  const el = document.createElement('div');
  el.className = `toast${error ? ' error' : ''}`;
  el.textContent = message;
  document.body.append(el);
  setTimeout(() => el.remove(), 3500);
}
const money = (v) => (v == null || v === '' ? 'A combinar' : Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }));
const dateBR = (d) => new Date(d).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
const statusName = (s) => ({ 1: 'Disponível', 2: 'Em execução', 3: 'Finalizado' })[s] || '—';
const proposalStatus = (s) => ({ 1: ['Pendente', 'warn'], 2: ['Aceita', ''], 3: ['Recusada', 'bad'] })[s] || ['—', ''];
const contractStatus = (s) => ({ 1: ['Em execução', 'warn'], 2: ['Concluído', ''], 3: ['Cancelado', 'bad'] })[s] || ['—', ''];
const paymentStatus = (s) => ({ 1: ['Pendente', 'warn'], 2: ['Confirmado', ''], 3: ['Cancelado', 'bad'] })[s] || ['—', ''];
function escapeHtml(v = '') {
  return String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
const parseMoney = (v) => Number(String(v).replace(/\./g, '').replace(',', '.')) ;

function requireLogin() {
  if (!token()) { location.replace('login.html'); return false; }
  return true;
}
function logout(expired = false) {
  localStorage.removeItem('prumo_token');
  localStorage.removeItem('prumo_user');
  location.href = expired ? 'login.html' : 'index.html';
}

/* ---------- Modais ---------- */
function openModal(html) {
  closeModal();
  const wrap = document.createElement('div');
  wrap.className = 'modal-backdrop';
  wrap.id = 'modal-root';
  wrap.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><button class="modal-close" aria-label="Fechar">✕</button>${html}</div>`;
  wrap.addEventListener('click', (e) => { if (e.target === wrap) closeModal(); });
  wrap.querySelector('.modal-close').addEventListener('click', closeModal);
  document.body.append(wrap);
  return wrap.querySelector('.modal');
}
function closeModal() { document.querySelector('#modal-root')?.remove(); }

/* Formulário em modal. fields: [{name,label,type,value,required,min,step,max,placeholder,textarea}] */
function formModal({ title, description = '', fields, submitLabel = 'Salvar', onSubmit }) {
  const inputs = fields.map((f) => {
    const common = `name="${f.name}" ${f.required ? 'required' : ''} ${f.placeholder ? `placeholder="${escapeHtml(f.placeholder)}"` : ''}`;
    const control = f.textarea
      ? `<textarea ${common}>${escapeHtml(f.value ?? '')}</textarea>`
      : `<input ${common} type="${f.type || 'text'}" value="${escapeHtml(f.value ?? '')}" ${f.min != null ? `min="${f.min}"` : ''} ${f.max != null ? `max="${f.max}"` : ''} ${f.step ? `step="${f.step}"` : ''} ${f.maxlength ? `maxlength="${f.maxlength}"` : ''}>`;
    return `<div class="field"><label>${escapeHtml(f.label)}</label>${control}</div>`;
  }).join('');
  const modal = openModal(`<h2>${escapeHtml(title)}</h2>${description ? `<p class="muted">${escapeHtml(description)}</p>` : ''}<form>${inputs}<div class="form-actions"><button type="button" class="secondary" data-cancel>Cancelar</button><button type="submit">${escapeHtml(submitLabel)}</button></div></form>`);
  modal.querySelector('[data-cancel]').addEventListener('click', closeModal);
  modal.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.submitter || modal.querySelector('[type=submit]');
    btn.disabled = true;
    try { await onSubmit(Object.fromEntries(new FormData(e.target))); closeModal(); }
    catch (err) { toast(err.message, true); btn.disabled = false; }
  });
  modal.querySelector('input,textarea')?.focus();
}

function confirmModal({ title, message, confirmLabel = 'Confirmar', danger = false }) {
  return new Promise((resolve) => {
    const modal = openModal(`<h2>${escapeHtml(title)}</h2><p class="muted">${escapeHtml(message)}</p><div class="form-actions"><button class="secondary" data-no>Cancelar</button><button class="${danger ? 'danger' : ''}" data-yes>${escapeHtml(confirmLabel)}</button></div>`);
    const done = (v) => { closeModal(); resolve(v); };
    modal.querySelector('[data-no]').addEventListener('click', () => done(false));
    modal.querySelector('[data-yes]').addEventListener('click', () => done(true));
    modal.parentElement.addEventListener('click', (e) => { if (e.target === modal.parentElement) done(false); });
  });
}

/* ---------- Navegação ---------- */
function renderNav() {
  const el = document.querySelector('#nav');
  if (!el) return;
  const page = location.pathname.split('/').pop() || 'index.html';
  const link = (href, icon, label, cls = '') => `<a href="${href}" class="${cls} ${page === href ? 'active' : ''}"><span class="ic">${icon}</span>${label}</a>`;
  el.innerHTML = token()
    ? link('index.html', '🔎', 'Explorar') + link('publicar.html', '➕', 'Publicar', 'desk') + link('minhas-publicacoes.html', '📋', 'Minhas') +
      link('conversas.html', '💬', 'Conversas') + link('contratos.html', '🤝', 'Contratos') + link('notificacoes.html', '🔔', 'Notificações', 'desk') + link('perfil.html', '👤', 'Perfil')
    : link('index.html', '🔎', 'Explorar') + link('login.html', '🔑', 'Entrar') + link('cadastro.html', '✨', 'Criar conta', 'btn');
  const right = document.querySelector('#nav-right');
  if (right && token()) {
    right.innerHTML = `<a class="bell" href="notificacoes.html" aria-label="Notificações">🔔<b id="badge" class="hidden"></b></a>`;
    api('/notificacoes').then((rows) => {
      const n = rows.filter((x) => !x.lida).length;
      const b = document.querySelector('#badge');
      if (b && n) { b.textContent = n > 9 ? '9+' : n; b.classList.remove('hidden'); }
    }).catch(() => {});
  }
}

/* ---------- PWA: service worker, instalação, offline ---------- */
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstall = e;
  const right = document.querySelector('#nav-right');
  if (right && !document.querySelector('#install-btn')) {
    const b = document.createElement('button');
    b.id = 'install-btn'; b.className = 'install-btn'; b.textContent = '⬇ Instalar app';
    b.addEventListener('click', async () => { deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; b.remove(); });
    right.prepend(b);
  }
});
window.addEventListener('appinstalled', () => document.querySelector('#install-btn')?.remove());

function updateOnlineBanner() {
  let el = document.querySelector('#offline-banner');
  if (!navigator.onLine && !el) {
    el = document.createElement('div');
    el.id = 'offline-banner';
    el.textContent = 'Você está offline. Algumas ações ficarão indisponíveis.';
    document.body.append(el);
  } else if (navigator.onLine && el) el.remove();
}
window.addEventListener('online', updateOnlineBanner);
window.addEventListener('offline', updateOnlineBanner);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

document.addEventListener('DOMContentLoaded', () => { renderNav(); updateOnlineBanner(); });
