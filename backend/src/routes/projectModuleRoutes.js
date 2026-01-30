const router = require("express").Router();
const controller = require("../controllers/projectModuleController");

/* ================= PROJECT MODULE ROUTES ================= */
router.get("/", controller.getAllProjects);
router.get("/:id", controller.getProjectById);
router.put("/:id", controller.updateProject);
router.get("/by-lead/:leadId", controller.getProjectByLeadId);


module.exports = router;
