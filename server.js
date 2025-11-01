
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/clinicDB')
  .then(() => console.log('MongoDB Connected ✅'))
  .catch(err => console.log(err));

app.listen(5000, () => console.log('Server running on port 5000'));
const patientsRoutes = require('./routes/patientsRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');

app.use('/api/patients', patientsRoutes);
app.use('/api/appointments', appointmentRoutes);