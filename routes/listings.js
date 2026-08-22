//listings.js
if(process.env.NODE_ENV != "production") {
   require("dotenv").config();
}

const express = require("express");
const router = express.Router();
const wrapasync = require("../utils/wrapasync.js");
const listing = require("../models/listing");
const {isloggedin, isowned} = require("../middlewere.js");
const {validateListing} = require("../middlewere.js");
const { populate } = require("../models/review.js");

const conlisting = require("../controller/conlisting");

const multer = require("multer");
const {storage} = require("../cloudconfig.js");
const upload = multer({storage});

router
    .route("/")
    .get(wrapasync(conlisting.index))
    .post(
        isloggedin,
        upload.single("listing[image]"),
        validateListing,
        wrapasync(conlisting.createlisting),
    )
   


// new listing form
router.get("/new" ,isloggedin ,  wrapasync(conlisting.rendernewform)
)

router.route("/:id")
.get( wrapasync(conlisting.showlisting))
.put( isloggedin,isowned, upload.single("listing[image]") ,validateListing, wrapasync(conlisting.updatelisting))
.delete(isloggedin, isowned, wrapasync(conlisting.deletelisting));


//edit form
router.get("/:id/edit", isloggedin ,isowned,  wrapasync(conlisting.rendereditform));


module.exports = router;