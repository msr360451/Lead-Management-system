module.exports = (sequelize, DataTypes) => {
  const ProjectType = sequelize.define(
    "ProjectType",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      description: {
        type: DataTypes.STRING, // ✅ ADDED
        allowNull: true,
      },
    },
    {
      tableName: "project_types",
    }
  );

  return ProjectType;
};
