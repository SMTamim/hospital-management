let myLabTests = [
  { id: 1, test_name: 'CBC', doctor: 'Dr. Rahim Uddin', price: 500, status: 'completed', result: 'Normal' },
  { id: 2, test_name: 'X-Ray', doctor: 'Dr. Ayesha Khan', price: 800, status: 'pending', result: '' },
];
function renderMyLabTests() {
  const tbody = document.getElementById('labTable');
  if (!tbody) return;
  tbody.innerHTML = '';
  myLabTests.forEach(t => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${t.test_name}</td><td>${t.doctor}</td><td>${t.price}</td><td>${statusBadge(t.status)}</td><td>${t.result || '-'}</td>`;
    tbody.appendChild(tr);
  });
}
document.addEventListener('DOMContentLoaded', renderMyLabTests);