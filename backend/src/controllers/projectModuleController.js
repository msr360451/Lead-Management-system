const db = require("../models");

/* ================= GET ALL PROJECTS ================= */
exports.getAllProjects = async (req, res) => {
  try {
    const projects = await db.Project.findAll({
      include: [
        {
          model: db.ProjectType,
          as: "projectType",
          attributes: ["id", "name"],
        },
      ],
      order: [["id", "DESC"]],
    });

    res.json(projects);
  } catch (err) {
    console.error("❌ GET PROJECTS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

/* ================= GET PROJECT BY ID ================= */
exports.getProjectById = async (req, res) => {
  try {
    const project = await db.Project.findByPk(req.params.id, {
      include: [
        {
          model: db.ProjectType,
          as: "projectType",
          attributes: ["id", "name"],
        },
      ],
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project);
  } catch (err) {
    console.error("❌ GET PROJECT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

/* ================= UPDATE PROJECT ================= */
exports.updateProject = async (req, res) => {
  try {
    await db.Project.update(req.body, {
      where: { id: req.params.id },
    });

    res.json({ message: "Project updated successfully" });
  } catch (err) {
    console.error("❌ UPDATE PROJECT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

/* ================= GET PROJECT BY LEAD ID ================= */
exports.getProjectByLeadId = async (req, res) => {
  try {
    const project = await db.Project.findOne({
      where: { lead_id: req.params.leadId },
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project);
  } catch (err) {
    console.error("❌ GET PROJECT BY LEAD ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

