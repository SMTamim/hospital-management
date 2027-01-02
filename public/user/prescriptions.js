let myPrescriptions = [
  { id: 1, doctor: 'Dr. Rahim Uddin', date: '2027-01-10', diagnosis: 'Fever', advice: 'Rest well', items: [{ medicine_name: 'Paracetamol', dosage: '500mg', days: 3 }] },
];

function renderMyPrescriptions() {
  const el = document.getElementById('prescList');
  if (!el) return;
  el.innerHTML = '';
  myPrescriptions.forEach(p => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <h3 style="color:var(--primary);">${p.doctor} - ${p.date}</h3>
      <p><strong>Diagnosis:</strong> ${p.diagnosis}</p>
      <p><strong>Advice:</strong> ${p.advice}</p>
      <table><thead><tr><th>Medicine</th><th>Dosage</th><th>Days</th></tr></thead><tbody>
        ${p.items.map(i => `<tr><td>${i.medicine_name}</td><td>${i.dosage}</td><td>${i.days}</td></tr>`).join('')}
      </tbody></table>
      <button class="btn btn-sm" style="margin-top:8px;" onclick="window.print()">Print</button>`;
    el.appendChild(div);
  });
}
document.addEventListener('DOMContentLoaded', renderMyPrescriptions);