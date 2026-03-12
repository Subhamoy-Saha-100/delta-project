const Listing = require("../models/listing");
const Review = require("../models/review.js");
const { listingSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError");

module.exports.createReview = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    const review = new Review(req.body.review);
    review.author = req.user._id;
    review.listing = id;
    listing.reviews.push(review);
    await review.save();
    await listing.save();
    req.flash("success", "New Review Created!");
    res.redirect(`/listings/${id}`);
}

module.exports.destroyReview = async (req, res) => {
    let {id , reviewId} = req.params;
    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listings/${id}`);
}