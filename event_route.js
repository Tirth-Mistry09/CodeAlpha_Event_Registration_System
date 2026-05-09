const {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/event_controller");
const express = require("express");



const router = express.Router();

router.post("/", createEvent);
router.get("/", getAllEvents);
router.get("/:id", getSingleEvent);
// Update event
router.put("/:id", updateEvent);

// Delete event
router.delete("/:id", deleteEvent);
module.exports = router;