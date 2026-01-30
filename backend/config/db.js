const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,     // from .env
  process.env.DB_USER,     // from .env
  process.env.DB_PASSWORD, // from .env
  {
    host: process.env.DB_HOST, // from .env
    dialect: "mysql",
    logging: false,
  }
);

module.exports = sequelize;
