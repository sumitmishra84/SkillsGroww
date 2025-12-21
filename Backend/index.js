const express = require('express');
const bodyParser = require('body-parser');
const sequelize = require('./config/db');  // Correct path to db.js
const userRoutes = require('./routes/userRoutes');

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());  // Using Express's built-in JSON parser

// Routes
app.use('/api/users', userRoutes);

// Sync database and start the server
sequelize.sync()
  .then(() => {
    console.log('Database connected and synced!');
    app.listen(5000, () => {
      console.log('Server running on http://localhost:5000');
    });
  })
  .catch((err) => {
    console.error('Error connecting to database:', err);
  });
