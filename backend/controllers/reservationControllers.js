const Reservation = require("../models/Reservation");

exports.createReservation = async (req, res, next) => {
  try {
    const { customerName, email, phone, date, time, guests } = req.body;

    const reservation = await Reservation.create({
      user: req.user.id,
      customerName,
      email,
      phone,
      date,
      time,
      guests
    });

    res.status(201).json(reservation);
  } catch (error) {
    next(error);
  }
};

exports.getUserReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({ user: req.user.id }).sort({ date: 1 });
    res.json(reservations);
  } catch (error) {
    next(error);
  }
};

exports.getReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find().populate("user", "name email").sort({ date: 1 });
    res.json(reservations);
  } catch (error) {
    next(error);
  }
};

exports.deleteReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      res.status(404);
      throw new Error("Reservation not found");
    }

    if (reservation.user.toString() !== req.user.id && req.user.role !== "admin") {
      res.status(403);
      throw new Error("Not authorized to delete this reservation");
    }

    await reservation.remove();
    res.json({ message: "Reservation cancelled" });
  } catch (error) {
    next(error);
  }
};
