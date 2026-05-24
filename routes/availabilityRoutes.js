const express = require("express");
const router = express.Router();
const {
  addAvailability,
  getTutorAvailability,
} = require("../controllers/availabilityController");

router.post("/", addAvailability);
router.get("/:tutorId", getTutorAvailability);

module.exports = router;
