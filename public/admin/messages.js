let messages = [
  { id: 1, name: 'Rahim Ali', email: 'rahim@example.com', message: 'Do you have emergency service?', is_read: false, created_at: '2027-01-01' },
  { id: 2, name: 'Nadia Akter', email: 'nadia@example.com', message: 'What are visiting hours?', is_read: true, created_at: '2027-01-02' },
];

function renderMessages() {
  const tbody = document.getElementById('msgTable');
  if (!tbody) return;
  tbody.innerHTML = '';
  messages.forEach(m => {
    const tr = document.createElement('tr');
    if (!m.is_read) tr.style.fontWeight = '600';
    tr.innerHTML = `<td>${m.name}</td><td>${m.email}</td><td>${m.message}</td><td>${m.created_at}</td><td>${m.is_read ? 'Read' : 'Unread'}</td><td><button class="btn btn-sm" onclick="markRead(${m.id})">Mark as read</button></td>`;
    tbody.appendChild(tr);
  });
}
function markRead(id) {
  const m = messages.find(x => x.id === id);
  if (m) { m.is_read = true; renderMessages(); }
}
document.addEventListener('DOMContentLoaded', renderMessages);