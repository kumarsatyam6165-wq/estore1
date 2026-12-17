const mongoose = require('mongoose');

/**
 * Connect Node.js / Express to MongoDB using Mongoose.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected successfully: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    console.error('Make sure MongoDB Server is running locally (or check MONGO_URI in .env).');
    process.exit(1);
  }
};

module.exports = connectDB;
