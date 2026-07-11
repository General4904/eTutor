const Booking = require("../models/Booking");

const createBooking = async (req, res) => {
  try {
    const studentId = req.user.id;
    const { tutorId, date, timeSlot } = req.body;

    const conflictingBooking = await Booking.findOne({
      tutor: tutorId,
      date: new Date(date),
      timeSlot: timeSlot,
      status: {
        $in: ["pending", "confirmed"],
      },
    });

    if (conflictingBooking) {
      return res.status(400).json({
        message:
          "This tutor is already booked or already has a pending request for this time slot",
      });
    }

    const booking = await Booking.create({
      student: studentId,
      tutor: tutorId,
      date,
      timeSlot,
    });

    // 2. Write to New Prisma Postgres
    const postgresResult = await prisma.booking.create({
      data: {
        studentId: studentPgId,
        tutorId: tutorPgId,
        date: new Date(date),
        timeSlot: timeSlot,
        status: "pending",
      },
    });

    res.status(201).json({
      message: "Data synchronized across Document and Relational stores!",
      booking,
      postgres: { id: postgresResult.id },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getStudentBooking = async (req, res) => {
  try {
    const studentId = req.user.id;

    const bookings = await Booking.find({ student: studentId }).populate(
      "tutor",
      "firstname lastname email",
    );

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { createBooking, getStudentBooking };
