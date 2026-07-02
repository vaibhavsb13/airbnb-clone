const Listing = require("../models/listings");
const Review = require("../models/reviews");
const ExpressError = require("../utils/expressError");

module.exports.postReview = async (req, res) => {
  let { id } = req.params;
  let { comment, rating } = req.body;
  let listing = await Listing.findById(id);
  if (!listing) {
    throw new ExpressError(404, "Listing not found");
  }
  const review = new Review({
    comment: comment,
    rating: rating,
    author: req.user._id,
  });
  listing.reviews.push(review._id);
  await review.save();

  await listing.save();
  req.flash("success", "Review Added!");
  res.redirect(`/listings/${listing._id}`);
};

module.exports.deleteReview = async (req, res) => {
  let { id, reviewId } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  req.flash("success", "Review Deleted!");
  res.redirect(`/listings/${id}`);
};
