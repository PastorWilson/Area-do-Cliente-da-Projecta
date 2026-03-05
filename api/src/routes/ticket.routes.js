const router = require("express").Router();
const controller = require("../controllers/ticket.controller");
const auth = require("../middlewares/authMiddleware");

// Criar ticket
router.post("/", auth, controller.createTicket);
router.get("/", auth, controller.getTickets);
router.get("/:id", auth, controller.getTicketById);
router.post("/message", auth, controller.sendMessage);
module.exports = router;