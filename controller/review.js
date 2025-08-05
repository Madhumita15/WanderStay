const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.addReview = async(req, res)=>{
  let {id} = req.params;
  let newReview = req.body.review;
  let review1 = new Review({
    rating: newReview.rating,
    comment: newReview.comment
  })
  review1.save()
  review1.author = req.user._id
  let listing = await Listing.findById(id);
  listing.reviews.push(review1);
  listing.save()
  // console.log(listing)
  req.flash("success", "review added")
  res.redirect(`/listings/${id}`)

}


module.exports.deleteReview = async(req, res)=>{
  let {id, reviewId} = req.params
  await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}})
  await Review.findByIdAndDelete(reviewId)
  req.flash("success", "review deleted")
  res.redirect(`/listings/${id}`)

}