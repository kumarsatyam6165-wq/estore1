require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Middleware to allow cross-origin requests
app.use(cors());

// Middleware to parse incoming JSON request bodies (req.body)
app.use(express.json());

// Basic Health-Check Route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'E-Commerce Backend API (MongoDB) is running!',
  });
});

// API Routes
app.use('/api/auth', authRoutes);

// 404 & Error Handling Middleware (must be after routes)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB first, then start the Express server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});
