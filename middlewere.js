const listing = require("./models/listing");
const ExpressError = require("./utils/expresserror.js");
const {listingschema} = require("./schema.js");
const { reviewschema } = require("./schema.js");
const review = require("./models/review.js");

//middlewere.js
module.exports.isloggedin = (req, res, next) => {
    if(!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error"  , "you must be logged in to create listing");
        return res.redirect("/login");
    }
    next();
}

module.exports.saveredirecturl = (req, res , next) => {
    if(req.session.redirectUrl)  {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

module.exports.isowned =async  (req, res, next) => {
    let {id} = req.params;
    let foundListing = await listing.findById(id); 

    if(!foundListing.owner._id.equals(res.locals.curruser._id)) {
        req.flash("error" , "you are not the owner");
        return res.redirect(`/listings/${id}`);
    }

    next();
}

module.exports.validateListing = (req, res, next) => {
    let {error} = listingschema.validate(req.body);
  
   if(error) {
      throw new ExpressError(400, error.message);
   }else {
      next();
   }
};

module.exports.validatereview  = (req, res, next) => {
    let {error} = reviewschema.validate(req.body); 
  
   if(error) {
      throw new ExpressError(400, error.message);
   }else {
      next();
   }
};

module.exports.isreviewauthor =async  (req, res, next) => {
    let {reviewId} = req.params;
    let foundreview = await review.findById(reviewId); 

    if(!foundreview.author.equals(res.locals.curruser._id)) {
        req.flash("error" , "you are not the authoor of this review");
        return res.redirect(`/listings/${req.params.id}`);
    }

    next();
}
