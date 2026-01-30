const service = require("../services/leadService");

/* ================= GET ALL ================= */
exports.getAll = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= GET BY ID ================= */
exports.getById = async (req, res) => {
  try {
    const leadId = req.params.id;
    const lead = await service.getById(leadId);
    const attachments = await service.getLeadFiles(leadId);

    res.json({ lead, attachments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= CREATE ================= */
exports.create = async (req, res) => {
  try {
    const data = req.body;
    const result = await service.create(data);
    const leadId = result.id;

    if (req.files && req.files.length > 0) {
      await service.saveLeadFiles(leadId, req.files);
    }

    res.json({ message: "Lead created with attachments", leadId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= UPDATE (PROTECTED) ================= */
exports.update = async (req, res) => {
  try {
    const leadId = req.params.id;
    const lead = await service.getById(leadId);

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    if (lead.status === "Converted") {
      return res.status(400).json({
        message: "Converted leads cannot be edited",
      });
    }

    await service.update(leadId, req.body);

    if (req.files && req.files.length > 0) {
      await service.saveLeadFiles(leadId, req.files);
    }

    res.json({ message: "Updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= DELETE LEAD (✅ FINAL & CORRECT) ================= */
exports.remove = async (req, res) => {
  try {
    const leadId = req.params.id;

    const lead = await service.getById(leadId);
    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    // 🔒 ONLY BUSINESS RULE
    if (lead.status === "Converted") {
      return res.status(400).json({
        message: "Converted leads cannot be deleted",
      });
    }

    // ✅ Projects auto-deleted by DB CASCADE
    await service.remove(leadId);

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

/* ================================================= */
/* ========== DELETE ATTACHMENT CONTROLLER ========= */
/* ================================================= */

exports.deleteAttachment = async (req, res) => {
  try {
    await service.deleteLeadFile(req.params.id);
    res.json({ message: "Attachment deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
