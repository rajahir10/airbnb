const review = require("../models/review");
const listing = require("../models/listing");

module.exports.createreview =  async (req,res) => {
   let listings = await listing.findById(req.params.id);
   let newreview = new review(req.body.review);
   newreview.author = req.user._id;
   listings.reviews.push(newreview);
   await newreview.save();
   await listings.save();
   console.log("review successful");
   res.redirect(`/listings/${listings._id}`);
};

module.exports.deletereview = async(req, res) => {
  let {id, reviewId} =  req.params; 
  let delele =  await listing.findByIdAndUpdate(id, {
   $pull: { reviews: reviewId },
   });
  await review.findByIdAndDelete(reviewId);
  console.log(delele);
  res.redirect(`/listings/${id}`);
};