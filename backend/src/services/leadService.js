const db = require("../models");
const Lead = db.Lead;
const ProjectType = db.ProjectType;
const LeadFile = db.LeadFile;

const fs = require("fs");
const path = require("path");

/* ================= GET ALL LEADS ================= */
exports.getAll = async () => {
  return Lead.findAll({
    include: [
      {
        model: ProjectType,
        as: "projectType",
        attributes: ["id", "name"],
      },
    ],
    order: [["id", "DESC"]],
  });
};

/* ================= CREATE LEAD ================= */
exports.create = async (data) => {
  return Lead.create(data);
};

/* ================= GET LEAD BY ID ================= */
exports.getById = async (id) => {
  return Lead.findByPk(id);
};

/* ================= UPDATE LEAD ================= */
exports.update = async (id, data) => {
  return Lead.update(data, { where: { id } });
};

/* ================= DELETE LEAD ================= */
exports.remove = async (id) => {
  return Lead.destroy({ where: { id } });
};

/* ================================================= */
/* ========== ✅ ADDITION FOR MULTIPLE FILES ========= */
/* ================================================= */

exports.saveLeadFiles = async (leadId, files) => {
  const records = files.map((file) => ({
    lead_id: leadId,
    file_name: file.originalname,
    file_path: file.filename,
  }));

  return LeadFile.bulkCreate(records);
};

exports.getLeadFiles = async (leadId) => {
  return LeadFile.findAll({
    where: { lead_id: leadId },
    order: [["id", "DESC"]],
  });
};

/* ================================================= */
/* ========== ✅ DELETE SINGLE ATTACHMENT API ========= */
/* ================================================= */

exports.deleteLeadFile = async (fileId) => {
  const file = await LeadFile.findByPk(fileId);
  if (!file) throw new Error("Attachment not found");

  const filePath = path.join(__dirname, "../../uploads", file.file_path);

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  await file.destroy();
  return true;
};


