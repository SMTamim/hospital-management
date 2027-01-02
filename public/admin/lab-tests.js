let patients = [ { id:1, name:'Rahim Ali' }, { id:2, name:'Nadia Akter' } ];
let doctors = [ { id:1, name:'Dr. Rahim Uddin' }, { id:2, name:'Dr. Ayesha Khan' } ];
let labTests = [
  { id:1, patient:'Rahim Ali', doctor:'Dr. Rahim Uddin', test_name:'CBC', price:500, status:'pending', result:'' },
];

function renderLabTests() {
  const tbody = document.getElementById('labTable');
  if (!tbody) return;
  const f = document.getElementById('filterStatus')?.value;
  const list = f ? labTests.filter(t => t.status === f) : labTests;
  tbody.innerHTML = '';
  list.forEach(t => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${t.patient}</td><td>${t.doctor}</td><td>${t.test_name}</td><td>${t.price}</td><td>${statusBadge(t.status)}</td><td>${t.result||'-'}</td>
      <td>${t.status === 'pending' ? `<button class="btn btn-sm" onclick="openResultModal(${t.id})">Enter Result</button>` : ''}</td>`;
    tbody.appendChild(tr);
  });
}
function populateSelects() {
  const p = document.getElementById('orderPatient'); const d = document.getElementById('orderDoctor');
  if (p) p.innerHTML = patients.map(x=>`<option value="${x.id}">${x.name}</option>`).join('');
  if (d) d.innerHTML = doctors.map(x=>`<option value="${x.id}">${x.name}</option>`).join('');
}
function openOrderModal() { populateSelects(); document.getElementById('orderModal').classList.add('open'); }
function closeOrderModal() { document.getElementById('orderModal').classList.remove('open'); }
function saveOrder() {
  const pId = document.getElementById('orderPatient').value;
  const dId = document.getElementById('orderDoctor').value;
  const name = document.getElementById('orderTest').value.trim();
  const price = parseFloat(document.getElementById('orderPrice').value);
  if (!name) { alert('Test name required'); return; }
  const pn = patients.find(x=>x.id==pId)?.name;
  const dn = doctors.find(x=>x.id==dId)?.name;
  labTests.push({ id: Date.now(), patient: pn, doctor: dn, test_name: name, price, status: 'pending', result: '' });
  closeOrderModal(); renderLabTests();
}
function openResultModal(id) {
  document.getElementById('resultId').value = id;
  document.getElementById('resultText').value = '';
  document.getElementById('resultModal').classList.add('open');
}
function closeResultModal() { document.getElementById('resultModal').classList.remove('open'); }
function saveResult() {
  const id = document.getElementById('resultId').value;
  const res = document.getElementById('resultText').value.trim();
  if (!res) { alert('Result required'); return; }
  const t = labTests.find(x=>x.id==id);
  if (t && t.status === 'completed') { alert('Completed test cannot be changed'); return; }
  if (t) { t.result = res; t.status = 'completed'; }
  closeResultModal(); renderLabTests();
}
document.addEventListener('DOMContentLoaded', renderLabTests);