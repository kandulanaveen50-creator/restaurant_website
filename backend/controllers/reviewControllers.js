const Review = require("../models/Review");

exports.addReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    const review = await Review.create({
      user: req.user.id,
      rating,
      comment
    });

    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

exports.getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      res.status(404);
      throw new Error("Review not found");
    }

    if (review.user.toString() !== req.user.id && req.user.role !== "admin") {
      res.status(403);
      throw new Error("Not authorized to delete this review");
    }

    await review.remove();
    res.json({ message: "Review removed" });
  } catch (error) {
    next(error);
  }
};
