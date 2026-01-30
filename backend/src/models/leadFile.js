module.exports = (sequelize, DataTypes) => {
  const LeadFile = sequelize.define(
    "LeadFile",
    {
      lead_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      file_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      file_path: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "lead_files",
      timestamps: true,
    }
  );

  return LeadFile;
};
