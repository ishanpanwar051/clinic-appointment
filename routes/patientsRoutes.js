const express = require('express');
const router = express.Router();
const Patient = require('../models/patient');

router.post('/', async (req, res) => {
  const newPatient = new Patient(req.body);
  await newPatient.save();
  res.json({ message: 'Patient added!' });
});

router.get('/', async (req, res) => {
  const patients = await Patient.find();
  res.json(patients);
});

module.exports = router;