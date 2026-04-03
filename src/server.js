require('dotenv').config();

const dns = require('dns');
const express = require('express');
const mongoose = require('mongoose');

// Force public DNS servers
dns.setServers(['8.8.8.8', '8.8.4.4']);

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Bookwise API is running.',
    node_env: process.env.NODE_ENV || 'not set'
  });
});

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

console.log(`NODE_ENV: ${process.env.NODE_ENV || 'not set'}`);
console.log(`Using DNS servers: ${dns.getServers().join(', ')}`);

mongoose
  .connect(MONGO_URI, {
    family: 4
  })
  .then(() => {
    console.log('Successfully connected to MongoDB Atlas');
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Connection failed:', err.message);
  });