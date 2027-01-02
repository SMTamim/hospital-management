let appointments = [
  { id: 1, patient: 'Rahim Ali', doctor: 'Dr. Rahim Uddin', status: 'confirmed' },
];
let prescriptions = [
  { id: 1, appointment_id: 1, patient: 'Rahim Ali', doctor: 'Dr. Rahim Uddin', date: '2027-01-10', diagnosis: 'Fever', advice: 'Rest', items: [{ medicine_name: 'Paracetamol', dosage: '500mg', days: 3 }] },
];

function renderPrescriptions() {
  const tbody = document.getElementById('prescTable');
  if (!tbody) return;
  tbody.innerHTML = '';
  prescriptions.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${p.patient}</td><td>${p.doctor}</td><td>${p.date}</td><td>${p.diagnosis}</td>`;
    tbody.appendChild(tr);
  });
}
function populateApptSelect() {
  const sel = document.getElementById('apptSelect');
  if (!sel) return;
  const confirmed = appointments.filter(a => a.status === 'confirmed');
  sel.innerHTML = confirmed.map(a => `<option value="${a.id}">${a.patient} - ${a.doctor}</option>`).join('');
}
function addMedRow() {
  const div = document.getElementById('medRows');
  const row = document.createElement('div');
  row.className = 'form-row';
  row.innerHTML = `<div class="form-group"><input placeholder="Medicine" class="med-name"></div><div class="form-group"><input placeholder="Dosage" class="med-dose"></div><div class="form-group"><input placeholder="Days" class="med-days"></div>`;
  div.appendChild(row);
}
function openPrescModal() { populateApptSelect(); document.getElementById('medRows').innerHTML=''; addMedRow(); document.getElementById('prescModal').classList.add('open'); }
function closePrescModal() { document.getElementById('prescModal').classList.remove('open'); }
function savePresc() {
  const apptId = document.getElementById('apptSelect').value;
  const diagnosis = document.getElementById('diagnosis').value.trim();
  const advice = document.getElementById('advice').value.trim();
  const items = [];
  document.querySelectorAll('#medRows .form-row').forEach(row => {
    items.push({ medicine_name: row.querySelector('.med-name').value.trim(), dosage: row.querySelector('.med-dose').value.trim(), days: row.querySelector('.med-days').value.trim() });
  });
  if (!diagnosis || items.length === 0 || !items[0].medicine_name) { alert('Diagnosis and at least one medicine required'); return; }
  const appt = appointments.find(a => a.id == apptId);
  if (!appt) { alert('Select a confirmed appointment'); return; }
  prescriptions.push({ id: Date.now(), appointment_id: apptId, patient: appt.patient, doctor: appt.doctor, date: '2027-01-10', diagnosis, advice, items });
  appt.status = 'completed';
  closePrescModal(); renderPrescriptions();
}
document.addEventListener('DOMContentLoaded', renderPrescriptions);
