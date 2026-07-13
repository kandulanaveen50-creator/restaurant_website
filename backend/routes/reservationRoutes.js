const router = require("express").Router();
const { auth, admin } = require("../middleware/authProtect");
const {
  createReservation,
  getReservations,
  deleteReservation,
  getUserReservations
} = require("../controllers/reservationControllers");

router.post("/", auth, createReservation);
router.get("/", auth, getUserReservations);
router.delete("/:id", auth, deleteReservation);
router.get("/admin", auth, admin, getReservations);

module.exports = router;
