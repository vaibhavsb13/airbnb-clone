const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync");
const { reviewSchema } = require("../schema");
const Listing = require("../models/listings");
const Review = require("../models/reviews");
const ExpressError = require("../utils/expressError");
const { validateReview, isLoggedIn, isAuthor } = require("../middlewares");
const reviewControls = require("../controllers/reviewControls");

router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewControls.postReview),
);

router.delete(
  "/:reviewId",
  isLoggedIn,
  isAuthor,
  wrapAsync(reviewControls.deleteReview),
);

module.exports = router;
