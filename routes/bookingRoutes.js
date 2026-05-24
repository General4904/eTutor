const express = require("express");
const router = express.Router();
const {
  createBooking,
  getStudentBooking,
} = require("../controllers/bookingController");
const protect = require("../middleware/authMiddleware");

router.post("/", protect, createBooking);
router.post("/my-bookings", protect, getStudentBooking);

module.exports = router;
