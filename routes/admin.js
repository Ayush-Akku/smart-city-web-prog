const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const News = require('../models/News');
const Contact = require('../models/Contact');

// Admin events list
router.get('/events', async (req, res) => {
  const events = await Event.find().sort({ date: 1 });
  res.render('admin/events_list', { events });
});

// Form to create new event
router.get('/events/new', (req, res) => {
  res.render('admin/event_form', { event: null });
});

// Edit event
router.get('/events/edit/:id', async (req, res) => {
  const event = await Event.findById(req.params.id);
  res.render('admin/event_form', { event });
});

// Handle create via admin form
router.post('/events', async (req, res) => {
  await Event.create(req.body);
  res.redirect('/admin/events');
});

// Handle update via admin form (method override)
router.put('/events/:id', async (req, res) => {
  await Event.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/admin/events');
});

// Delete event
router.delete('/events/:id', async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.redirect('/admin/events');
});

/* News admin */
router.get('/news', async (req, res) => {
  const news = await News.find().sort({ publishedAt: -1 });
  res.render('admin/news_list', { news });
});

router.get('/news/new', (req, res) => {
  res.render('admin/news_form', { item: null });
});

router.get('/news/edit/:id', async (req, res) => {
  const item = await News.findById(req.params.id);
  res.render('admin/news_form', { item });
});

router.post('/news', async (req, res) => {
  await News.create(req.body);
  res.redirect('/admin/news');
});

router.put('/news/:id', async (req, res) => {
  await News.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/admin/news');
});

router.delete('/news/:id', async (req, res) => {
  await News.findByIdAndDelete(req.params.id);
  res.redirect('/admin/news');
});

/* Contacts admin */
router.get('/contacts', async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.render('admin/contacts_list', { contacts });
});

router.delete('/contacts/:id', async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.redirect('/admin/contacts');
});

module.exports = router;
