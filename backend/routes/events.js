const express = require("express");
const router = express.Router();
const eventsController = require("../controllers/eventsController");

// Usando o controller
router.get("/", eventsController.getEvents);

module.exports = router;
