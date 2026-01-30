module.exports = (sequelize, DataTypes) => {
  const Project = sequelize.define("Projects", {
    lead_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    project_title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    project_type: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    notes: {
      type: DataTypes.TEXT,
    },
  });

  return Project;
};
