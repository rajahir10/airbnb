const listing = require("../models/listing");
const axios = require("axios");

module.exports.index = async (req, res) => {
   const alllistings = await listing.find({});
   res.render("listings/index" , {alllistings});
};

module.exports.rendernewform = async (req,res) => {
   res.render("listings/new.ejs");
}

module.exports.createlisting = async(req , res) => {
    let url;
    let filename;

    if (req.file) {
     url = req.file.path;
     filename = req.file.filename;
    }

   let newListing = new listing(req.body.listing);

   const query = `${newListing.location}, ${newListing.country}`;

   const response = await axios.get(
       "https://nominatim.openstreetmap.org/search",
       {
         params: {
            q:query,
            format: "json",
            limit:1
         },
         headers: {
            "User-Agent": "MyAirbnbApp/1.0"
         }
       }
   );

   if(response.data.length === 0) {
      req.flash("error" , "Location not found!");
      return res.redirect("/listings/new");
   }

   const lat = Number(response.data[0].lat);
   const lon = Number(response.data[0].lon);

   newListing.geometry = {
      type:"Point",
      coordinates: [lon, lat]
   };

   if (req.file) {
    newListing.image = {
        url,
        filename
    };
}
   newListing.owner = req.user._id;
   await newListing.save();
   req.flash("success" , "new listing save");
   res.redirect("/listings"); 
}

module.exports.showlisting = async (req, res) => {
   let {id} = req.params;
   const lists = await listing.findById(id).populate({
      path: "reviews",
   populate: {
      path:"author",
   },
   }).populate("owner");

   if(!lists) {
      req.flash("error" , "listing you requested for does not exist");
      return res.redirect("/listings");
   }
   res.render("listings/show.ejs" , {lists });
}

module.exports.rendereditform = async (req,res) => {
   const {id} = req.params;
   const lists = await listing.findById(id);
   res.render("listings/edit.ejs", {lists});
}

module.exports.updatelisting = async (req,res) => {
   const {id} = req.params;
   let newListing = await listing.findByIdAndUpdate(id , {...req.body.listing},
                                        { runValidators: true }
   );

   if(req.file) {

   let url = req.file.path;
   let filename = req.file.filename;
   newListing.image = { filename , url };
   await newListing.save();
   }

   res.redirect("/listings");
}

module.exports.deletelisting = async (req ,res) => {
   const {id} = req.params;
   await listing.findByIdAndDelete(id);
   res.redirect("/listings");
}

