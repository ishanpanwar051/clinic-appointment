const express = require('express');
const router = express.Router();
const Appointment = require('../models/appointment');

router.post('/', async (req, res) => {
  const newAppt = new Appointment(req.body);
  await newAppt.save();
  res.json({ message: 'Appointment booked!' });
});

router.get('/', async (req, res) => {
  const appts = await Appointment.find().populate('patientId');
  res.json(appts);
});

router.put('/:id', async (req, res) => {
  await Appointment.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: 'Appointment updated!' });
});

module.exports = router;