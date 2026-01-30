module.exports = (sequelize, DataTypes) => {
  const Lead = sequelize.define(
    "Lead",
    {
      title: DataTypes.STRING,
      client_name: DataTypes.STRING,
      client_position: DataTypes.STRING,
      client_contact: DataTypes.STRING,
      email: DataTypes.STRING,
      company: DataTypes.STRING,
      website: DataTypes.STRING,

      project_type: DataTypes.INTEGER, // FK → ProjectTypes.id

      plant_capacity: DataTypes.STRING,
      lead_type: DataTypes.STRING,
      lead_reference: DataTypes.STRING,
      industry: DataTypes.STRING,
      source: DataTypes.STRING,
      status: DataTypes.STRING,

      lead_assigned_to: DataTypes.STRING,

      description: DataTypes.TEXT,
      address_line: DataTypes.TEXT,
      city: DataTypes.STRING,
      state: DataTypes.STRING,
      pincode: DataTypes.STRING,
      country: DataTypes.STRING,
      location: DataTypes.STRING,
      attachment:DataTypes.STRING,
    },
    {
      tableName: "Leads",
      timestamps: true,
    }
  );

  return Lead;
};
