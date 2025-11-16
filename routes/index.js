const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const News = require('../models/News');

router.get('/', async (req, res) => {
  const events = await Event.find().sort({ date: 1 }).limit(3);
  const news = await News.find().sort({ publishedAt: -1 }).limit(3);
  res.render('index', { events, news });
});

router.get('/dashboard', (req,res)=>{
  res.render('dashboard');
});
router.get('/traffic', (req,res)=>{
  res.render('traffic');
});
router.get('/waste', (req,res)=>{
  res.render('waste');
});
router.get('/electricity', (req,res)=>{
  res.render('electricity');
});
router.get('/hospitals', (req,res)=>{
  res.render('hospitals');
});
router.get('/citizen-portal', (req,res)=>{
  res.render('citizen-portal');
});

router.get('/events', (req, res) => {
  res.render('events');
});

router.get('/news', (req, res) => {
  res.render('news');
});

router.get('/contact', (req, res) => {
  res.render('contact');
});

module.exports = router;
