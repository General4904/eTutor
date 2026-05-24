const Availability = require("../models/availabilityModel");

const addAvailability = async (req, res) => {
  try {
    const { tutorId, dayOfWeek, startTime, endTime } = req.body;

    const availability = await Availability.create({
      tutor: tutorId,
      dayOfWeek,
      startTime,
      endTime,
    });
    res.status(201).json({
      message: "Availability slot added sucessfully",
      availability,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getTutorAvailability = async (req, res) => {
  try {
    const { tutorId } = req.params;

    const slots = await Availability.find({
      tutor: tutorId,
    });

    res.status(200).json(slots);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { addAvailability, getTutorAvailability };
