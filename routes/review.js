const express = require("express");
const router = express.Router({ mergeParams: true });
const Review = require("../models/review.js");
const {reviewSchema} = require("../schema.js")
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError");
const Listing = require("../models/listing");
const {isLoggedIn, validateReview, isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/review.js");

// review
router.post("/",isLoggedIn,validateReview, wrapAsync(reviewController.createReview));



// Delete review route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview));

module.exports = router;