const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
  doctor: String,
  date: Date,
  status: { type: String, default: 'Pending' }
});

module.exports = mongoose.model('Appointment', appointmentSchema);