const API = '/api';

function getToken() { return localStorage.getItem('token'); }
function setToken(t) { localStorage.setItem('token', t); }
function clearToken() { localStorage.removeItem('token'); }
function getUser() { try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch(e){ return null; } }
function setUser(u) { localStorage.setItem('user', JSON.stringify(u)); }

function authHeaders() {
  const t = getToken();
  return t ? { 'Authorization': 'Bearer ' + t, 'Accept': 'application/json', 'Content-Type': 'application/json' }
           : { 'Accept': 'application/json', 'Content-Type': 'application/json' };
}

async function api(path, opts = {}) {
  const res = await fetch(API + path, {
    headers: authHeaders(),
    ...opts,
    body: opts.body ? (typeof opts.body === 'string' ? opts.body : JSON.stringify(opts.body)) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch(e) {}
  if (!res.ok) {
    const msg = (data && (data.message || (data.errors && Object.values(data.errors).flat().join(', ')))) || ('Error ' + res.status);
    throw new Error(msg);
  }
  return data;
}

function showMessage(containerId, text, type = 'success') {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.className = 'msg msg-' + type;
  el.textContent = text;
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 4000);
}

function requireAuth(role) {
  const u = getUser();
  if (!getToken() || !u) { window.location.href = '/login.html'; return null; }
  if (role && u.role !== role) { window.location.href = u.role === 'admin' ? '/admin/dashboard.html' : '/user/dashboard.html'; return null; }
  return u;
}

function logout() {
  api('/logout', { method: 'POST' }).catch(() => {}).finally(() => {
    clearToken(); localStorage.removeItem('user'); window.location.href = '/login.html';
  });
}

function renderSidebar(role) {
  const adminLinks = [
    ['Dashboard','/admin/dashboard.html'],
    ['Appointments','/admin/appointments.html'],
    ['Patients','/admin/patients.html'],
    ['Doctors','/admin/doctors.html'],
    ['Departments','/admin/departments.html'],
    ['Prescriptions','/admin/prescriptions.html'],
    ['Lab Tests','/admin/lab-tests.html'],
    ['Beds','/admin/beds.html'],
    ['Bills','/admin/bills.html'],
    ['Messages','/admin/messages.html'],
  ];
  const userLinks = [
    ['Dashboard','/user/dashboard.html'],
    ['Appointments','/user/appointments.html'],
    ['Prescriptions','/user/prescriptions.html'],
    ['Lab Tests','/user/lab-tests.html'],
    ['Bills','/user/bills.html'],
    ['Profile','/user/profile.html'],
  ];
  const links = role === 'admin' ? adminLinks : userLinks;
  const el = document.getElementById('sidebar');
  if (!el) return;
  const u = getUser();
  el.innerHTML = '<div class="logo">CarePoint Hospital</div>' +
    links.map(([name,href]) => `<a href="${href}">${name}</a>`).join('') +
    `<div style="margin-top:20px;padding:0 8px;font-size:13px;color:#6B7280;">${u ? u.name : ''}</div>`;
}

function renderTopbar(title) {
  const el = document.getElementById('topbar');
  if (!el) return;
  el.innerHTML = `<h1>${title}</h1><div><button class="btn btn-sm" onclick="toggleSidebar()">Menu</button> <button class="btn btn-sm" onclick="logout()">Logout</button></div>`;
}

function toggleSidebar() { document.querySelector('.sidebar')?.classList.toggle('open'); }
