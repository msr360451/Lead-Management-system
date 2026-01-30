const { ProjectType } = require("../models");

exports.getAllProjectTypes = () => {
  return ProjectType.findAll({ order: [["id", "DESC"]] });
};

exports.createProjectType = (data) => {
  return ProjectType.create({
    name: data.name,
    description: data.description // ✅ ADDED
  });
};

exports.deleteProjectType = (id) => {
  return ProjectType.destroy({ where: { id } });
};

exports.getById = (id) => {
  return ProjectType.findByPk(id);
};

exports.update = (id, data) => {
  return ProjectType.update(
    {
      name: data.name,
      description: data.description // ✅ ADDED
    },
    { where: { id } }
  );
};
