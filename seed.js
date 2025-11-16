require('dotenv').config();
const connectDB = require('./config/db');
const faker = require('faker');
const TrafficLight = require('./models/TrafficLight');
const Bus = require('./models/Bus');
const Hospital = require('./models/Hospital');
const WasteBin = require('./models/WasteBin');
const ElectricityMeter = require('./models/ElectricityMeter');
const Sensor = require('./models/Sensor');
const Event = require('./models/Event');
const News = require('./models/News');

async function seed() {
  await connectDB(process.env.MONGODB_URI || 'mongodb://localhost:27017/smartcity');

  // clear
  await Promise.all([
    TrafficLight.deleteMany({}),
    Bus.deleteMany({}),
    Hospital.deleteMany({}),
    WasteBin.deleteMany({}),
    ElectricityMeter.deleteMany({}),
    Sensor.deleteMany({}),
    Event.deleteMany({}),
    News.deleteMany({})
  ]);

  // Traffic lights
  const tls = [];
  for(let i=0;i<50;i++){
    tls.push({ location: 'Intersection '+(i+1), status: ['green','yellow','red'][i%3], intersectionId: 'INT-'+(100+i) });
  }
  await TrafficLight.insertMany(tls);

  // Buses
  const buses=[];
  for(let i=0;i<40;i++){
    buses.push({ route: 'B'+(i%10+1), busNumber: 'BUS-'+(300+i), capacity: 60, currentPassengers: Math.floor(Math.random()*60), location: {lat:28.6+Math.random()*0.1, lng:77.2+Math.random()*0.1} });
  }
  await Bus.insertMany(buses);

  // Hospitals
  const hospitals=[];
  for(let i=0;i<12;i++){
    hospitals.push({ name: 'City Hospital '+(i+1), address: 'Sector '+(i+3), bedsTotal: 200, bedsAvailable: Math.floor(Math.random()*200), contact: '+91'+Math.floor(9000000000+Math.random()*100000000), services: ['Emergency','Surgery','Maternity'] });
  }
  await Hospital.insertMany(hospitals);

  // Waste bins
  const bins=[];
  for(let i=0;i<80;i++){
    bins.push({ location: 'Sector '+(i%20+1), capacityLitres: 240, fillLevelPercent: Math.floor(Math.random()*100), needsCollection: Math.random()>0.8, lastCollected: new Date(Date.now()-Math.floor(Math.random()*7)*24*3600000) });
  }
  await WasteBin.insertMany(bins);

  // Electricity meters
  const meters=[];
  for(let i=0;i<60;i++){
    meters.push({ meterId: 'EM-'+(2000+i), location: 'Zone '+(i%12+1), currentUsageKW: +(Math.random()*5).toFixed(2), peakUsageKW: +(Math.random()*8+2).toFixed(2) });
  }
  await ElectricityMeter.insertMany(meters);

  // Sensors
  const sensors=[];
  const types=['temperature','noise','air-quality','occupancy'];
  for(let i=0;i<200;i++){
    sensors.push({ sensorId: 'S-'+(10000+i), type: types[i%types.length], location: 'Sector '+(i%30+1), value: +(Math.random()*100).toFixed(2), unit: types[i%types.length]==='temperature' ? '°C' : (types[i%types.length]==='air-quality' ? 'AQI' : 'dB') });
  }
  await Sensor.insertMany(sensors);

  // Events and news
  await Event.insertMany([
    { title: 'Smart City Expo 2025', summary: 'Annual showcase of smart city solutions', date: new Date('2025-12-05'), location: 'Convention Center', category: 'expo' },
    { title: 'Transport Townhall', summary: 'Community meeting on transport', date: new Date('2025-11-24'), location: 'Town Hall', category: 'public' }
  ]);
  await News.insertMany([
    { title: 'New Bus Rapid Transit Launch', summary: 'BRT announced for city', publishedAt: new Date('2025-10-05'), category: 'transport' },
    { title: 'Green Energy Drive', summary: 'Solar panels on municipal buildings', publishedAt: new Date('2025-09-01'), category: 'energy' }
  ]);

  console.log('Seed complete');
  process.exit(0);
}

seed();
