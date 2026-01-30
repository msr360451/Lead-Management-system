const { Sequelize, DataTypes } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,      // from .env
  process.env.DB_USER,      // from .env
  process.env.DB_PASSWORD,  // from .env
  {
    host: process.env.DB_HOST, // from .env
    port: process.env.DB_PORT,
    dialect: "mysql",
  }
);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.ProjectType = require("./projectTypeModel")(sequelize, DataTypes);
db.Lead = require("./leadModel")(sequelize, DataTypes);
db.LeadFile = require("./leadFile")(sequelize, DataTypes);
db.Project = require("./projectModel")(sequelize, DataTypes); // ✅ MOVED UP

/* ================= ASSOCIATIONS ================= */

// ProjectType ↔ Lead
db.ProjectType.hasMany(db.Lead, {
  foreignKey: "project_type",
});

db.Lead.belongsTo(db.ProjectType, {
  foreignKey: "project_type",
  as: "projectType",
});

// Lead ↔ Project
db.Lead.hasOne(db.Project, { foreignKey: "lead_id" });
db.Project.belongsTo(db.Lead, { foreignKey: "lead_id" });

// Project ↔ ProjectType
db.Project.belongsTo(db.ProjectType, {
  foreignKey: "project_type",
  as: "projectType",
});

/* ================= EXPORT (MUST BE LAST) ================= */
module.exports = db;
