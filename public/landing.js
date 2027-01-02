let departments = [
  { id: 1, name: 'Cardiology', description: 'Heart care' },
  { id: 2, name: 'Dental', description: 'Teeth and gums' },
  { id: 3, name: 'Neurology', description: 'Brain and nerves' },
  { id: 4, name: 'Orthopedics', description: 'Bones and joints' },
  { id: 5, name: 'Pediatrics', description: 'Children care' },
  { id: 6, name: 'Gynecology', description: 'Women health' },
];

let doctors = [
  { id: 1, name: 'Dr. Rahim Uddin', specialization: 'Cardiologist', department: 'Cardiology', fee: 800 },
  { id: 2, name: 'Dr. Ayesha Khan', specialization: 'Dentist', department: 'Dental', fee: 500 },
  { id: 3, name: 'Dr. Karim Hossain', specialization: 'Neurologist', department: 'Neurology', fee: 1000 },
  { id: 4, name: 'Dr. Nusrat Jahan', specialization: 'Orthopedic', department: 'Orthopedics', fee: 700 },
];

function renderDepartments() {
  const el = document.getElementById('deptList');
  if (!el) return;
  el.innerHTML = departments.map(d => `
    <div class="dept-card">
      <h3 style="color:var(--primary);">${d.name}</h3>
      <p style="font-size:14px;color:#6B7280;">${d.description}</p>
    </div>`).join('');
}

function renderDoctors() {
  const el = document.getElementById('doctorList');
  if (!el) return;
  el.innerHTML = doctors.map(d => `
    <div class="doctor-card">
      <h3>${d.name}</h3>
      <p style="font-size:14px;">${d.specialization} - ${d.department}</p>
      <p style="font-size:14px;font-weight:600;color:var(--primary);">Fee: ${d.fee} BDT</p>
    </div>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderDepartments();
  renderDoctors();
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cname').value.trim();
      const email = document.getElementById('cemail').value.trim();
      const message = document.getElementById('cmessage').value.trim();
      if (!name || !email || !message) { alert('All fields required'); return; }
      if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) { alert('Invalid email'); return; }
      alert('Message sent. Thank you!');
      form.reset();
    });
  }
});