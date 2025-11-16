const express = require('express');
const router = express.Router();
const TrafficLight = require('../models/TrafficLight');
const Bus = require('../models/Bus');
const Hospital = require('../models/Hospital');
const WasteBin = require('../models/WasteBin');
const ElectricityMeter = require('../models/ElectricityMeter');
const Sensor = require('../models/Sensor');

// simple list endpoints
router.get('/traffic-lights', async (req,res)=> {
  const items = await TrafficLight.find().limit(200);
  res.json(items);
});
router.get('/buses', async (req,res)=> {
  const items = await Bus.find().limit(200);
  res.json(items);
});
router.get('/hospitals', async (req,res)=> {
  const items = await Hospital.find().limit(200);
  res.json(items);
});
router.get('/waste-bins', async (req,res)=> {
  const items = await WasteBin.find().limit(200);
  res.json(items);
});
router.get('/electricity-meters', async (req,res)=> {
  const items = await ElectricityMeter.find().limit(200);
  res.json(items);
});
router.get('/sensors', async (req,res)=> {
  const items = await Sensor.find().limit(200);
  res.json(items);
});

module.exports = router;
