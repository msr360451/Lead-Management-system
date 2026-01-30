const service = require("../services/projectService");

exports.convertLead = async (req, res) => {
  try {
    const project = await service.convertLeadToProject(req.body);

    res.json({
      message: "Lead converted to project successfully",
      project,
    });
  } catch (err) {
    console.error("CONVERT ERROR:", err);
    res.status(500).json({ message: "Failed to convert lead" });
  }
};
