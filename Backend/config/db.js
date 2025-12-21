const { Sequelize } = require('sequelize');

// Create a new Sequelize instance
const sequelize = new Sequelize('skillgroww_db', 'root', 'Sumit1234', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,  // Disable SQL logging
});

sequelize.authenticate()
  .then(() => console.log('Database connected and authenticated!'))
  .catch(err => console.error('Unable to connect to the database:', err));

module.exports = sequelize;
