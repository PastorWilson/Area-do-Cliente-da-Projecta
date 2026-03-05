const router = require("express").Router();
const auth = require("../middlewares/authMiddleware");
const controller = require("../controllers/invoice.controller");

router.get("/", auth, controller.list);

module.exports = router;