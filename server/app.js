const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const mongoose = require('mongoose');
const paymentRoutes = require('./routes/paymentRoutes');  // Make sure you have the paymentRoutes file

const app = express();

app.use(express.json());  // Body parser middleware

// MongoDB connection (use your actual database URL here)
mongoose.connect(process.env.DATABASE_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error: ", err));

// Use the routes defined in the paymentRoutes.js file
app.use('/api/payment', paymentRoutes);

module.exports = app;
