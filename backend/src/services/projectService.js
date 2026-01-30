const db = require("../models");

exports.convertLeadToProject = async (data) => {
  // 1️⃣ Fetch lead
  const lead = await db.Lead.findByPk(data.lead_id);

  if (!lead) {
    throw new Error("Lead not found");
  }

  // 2️⃣ Create project
  const project = await db.Project.create({
    lead_id: lead.id,
    project_title: data.project_title,
    project_type: lead.project_type, // FK safety
    location: data.location,
    notes: data.notes,
  });

  // 3️⃣ UPDATE LEAD WITH CHANGED VALUES (🔥 REQUIRED BY MENTOR)
  await db.Lead.update(
    {
      title: data.project_title,
      project_type: lead.project_type, // or data.project_type if allowed
      description: data.notes,
      status: "Converted",
    },
    { where: { id: lead.id } }
  );

  return project;
};
