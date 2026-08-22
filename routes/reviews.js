const express = require("express");
const router = express.Router({ mergeParams: true }); // mergeParams to access :id from parent
const wrapasync = require("../utils/wrapasync.js");
const listing = require("../models/listing");
const review = require("../models/review.js");
const {validatereview, isloggedin,isreviewauthor} = require("../middlewere.js");

const conreview = require("../controller/conreview");



//create review
router.post("/" , isloggedin , validatereview, wrapasync(conreview.createreview));

//delete review
router.delete("/:reviewId" , isloggedin ,isreviewauthor, wrapasync(conreview.deletereview));

module.exports = router;