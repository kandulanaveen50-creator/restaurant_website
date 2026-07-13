const router = require("express").Router();
const { auth, admin } = require("../middleware/authProtect");
const {
  addReview,
  getReviews,
  deleteReview
} = require("../controllers/reviewControllers");

router.post("/", auth, addReview);
router.get("/", getReviews);
router.delete("/:id", auth, deleteReview);

module.exports = router;
