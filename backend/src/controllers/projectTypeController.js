const service = require("../services/projectTypeService");

/* 🔥 MISSING PART – ADD THIS ONLY */
const db = require("../models");
const ProjectType = db.ProjectType;
/* 🔥 END OF REQUIRED ADDITION */

exports.getAll = async (req, res) => {
  const data = await service.getAllProjectTypes();
  res.json(data);
};

exports.create = async (req, res) => {
  console.log("🔥 CREATE PROJECT TYPE API HIT");
  console.log("🔥 BODY RECEIVED:", req.body);

  try {
    const data = await ProjectType.create({
      name: req.body.name,
      description: req.body.description, // ✅ ADDED (ONLY REQUIRED LINE)
    });

    console.log("✅ SAVED TO DB:", data.toJSON());
    res.json(data);
  } catch (err) {
    console.error("❌ DB ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  await service.deleteProjectType(req.params.id);
  res.json({ message: "Deleted" });
};

exports.getById = async (req, res) => {
  const item = await service.getById(req.params.id);
  res.json(item);
};

exports.update = async (req, res) => {
  await service.update(req.params.id, {
    name: req.body.name,
    description: req.body.description, // ✅ ADDED
  });
  res.json({ message: "Updated" });
};
