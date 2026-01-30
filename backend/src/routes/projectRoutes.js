const router = require("express").Router();
const controller = require("../controllers/projectController");

// Convert Lead → Project
router.post("/convert", controller.convertLead);

module.exports = router;
