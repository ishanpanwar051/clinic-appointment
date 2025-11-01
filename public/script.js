const patientForm = document.getElementById('patientForm');
const apptForm = document.getElementById('apptForm');
const patientSelect = document.getElementById('patientSelect');
const apptTableBody = document.querySelector('#apptTable tbody');

const pname = document.getElementById('pname');
const page = document.getElementById('page');
const pproblem = document.getElementById('pproblem');
const pcontact = document.getElementById('pcontact');

const doctor = document.getElementById('doctor');
const date = document.getElementById('date');

const BASE_URL = 'http://localhost:5000/api';

// ✅ Load patients into dropdown
async function loadPatients() {
  try {
    const res = await fetch(`${BASE_URL}/patients`);
    const data = await res.json();

    // Dropdown ke starting me ek default option
    patientSelect.innerHTML = '<option value="">Select Patient</option>';

    // Har patient ko option me add karo
    data.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p._id;
      opt.textContent = p.name;
      patientSelect.appendChild(opt);
    });

    console.log("Patients loaded:", data);
  } catch (err) {
    console.error("Error loading patients:", err);
  }
}


async function loadAppointments() {
  try {
    const res = await fetch(`${BASE_URL}/appointments`);
    const data = await res.json();
    apptTableBody.innerHTML = data.map(a => `
      <tr>
        <td>${a.patientId?.name || 'Unknown'}</td>
        <td>${a.doctor}</td>
        <td>${new Date(a.date).toLocaleString()}</td>
        <td>${a.status}</td>
      </tr>
    `).join('');
  } catch (err) {
    console.error("Error loading appointments:", err);
  }
}


patientForm.addEventListener('submit', async e => {
  e.preventDefault();
  const patient = {
    name: pname.value,
    age: page.value,
    problem: pproblem.value,
    contact: pcontact.value
  };

  await fetch(`${BASE_URL}/patients`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patient)
  });

  alert('Patient Added!');
  patientForm.reset();
  await loadPatients(); 
});

apptForm.addEventListener('submit', async e => {
  e.preventDefault();

  if (!patientSelect.value) {
    alert("Please select a patient first!");
    return;
  }

  const appt = {
    patientId: patientSelect.value,
    doctor: doctor.value,
    date: date.value
  };

  await fetch(`${BASE_URL}/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(appt)
  });

  alert('Appointment Booked!');
  apptForm.reset();
  await loadAppointments();
});


loadPatients();
loadAppointments();
