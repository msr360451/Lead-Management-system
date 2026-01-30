const router = require("express").Router();
const controller = require("../controllers/leadController");
const upload = require("../middleware/upload");

router.get("/", controller.getAll);
router.get("/:id", controller.getById);

router.post("/", upload.array("attachments", 10), controller.create);
router.put("/:id", upload.array("attachments", 10), controller.update);

router.delete("/:id", controller.remove);

/* ✅ DELETE SINGLE ATTACHMENT */
router.delete("/attachments/:id", controller.deleteAttachment);




module.exports = router;
