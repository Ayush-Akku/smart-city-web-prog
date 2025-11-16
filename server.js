require('dotenv').config();
const express = require('express');
const app = express();
const path = require('path');
const methodOverride = require('method-override');
const mongoose = require('mongoose');
const connectDB = require('./config/db');

const indexRouter = require('./routes/index');
const apiRouter = require('./routes/api');

app.set('view engine','ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// connect to db
connectDB(process.env.MONGODB_URI || 'mongodb://localhost:27017/smartcity')
  .then(()=>console.log('MongoDB Connected'))
  .catch(err=>console.error('MongoDB connection error:', err.message));

// routes
app.use('/', indexRouter);
app.use('/api', apiRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server running on http://localhost:'+PORT));
