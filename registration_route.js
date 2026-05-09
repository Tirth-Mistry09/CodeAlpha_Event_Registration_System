const express = require("express");

const {
  registerForEvent,
  getAllRegistrations,
  cancelRegistration,
} = require("../controllers/registration_controller");

const router = express.Router();

// Register for event
router.post("/", registerForEvent);

// Get all registrations
router.get("/", getAllRegistrations);

// Cancel registration
router.delete("/:id", cancelRegistration);

module.exports = router;