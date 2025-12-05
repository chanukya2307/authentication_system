// config/db.js
const mongoose = require('mongoose');

const connectDB = async (mongoUri) => {
  if (!mongoUri) {
    console.error('MONGO_URI not provided. Please set process.env.MONGO_URI');
    process.exit(1);
  }

  try {
    mongoose.set('strictQuery', false);

    await mongoose.connect(mongoUri); // ⬅️ Removed deprecated options

    console.log('✅ MongoDB connected (Atlas)');
  } catch (err) {
    console.error('🔴 MongoDB connection error:', err.message);
    console.error('Check MONGO_URI, Atlas IP whitelist, and DB user credentials.');
    process.exit(1);
  }
};

module.exports = connectDB;
