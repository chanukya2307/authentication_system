// server.js
require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');
const connectDB = require('./config/db');

const app = express();

// connect DB
connectDB(process.env.MONGO_URI);

// middleware
app.use(express.json());
app.use(cookieParser());

// routes
app.use('/api/auth', require('./routes/auth'));

// static public files (optional)
app.use(express.static(path.join(__dirname, 'public')));

// start server only if not required by tests
if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
}

module.exports = app; // export for tests
