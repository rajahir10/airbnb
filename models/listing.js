//listing.js
const mongoose = require("mongoose");
const schema = mongoose.Schema;
const review = require("./review.js");

const listingschema = new schema({
    title: {
    type: String,
    required: true,
    },
    description: String,
    image: {
    url: String,
    filename: String,
    },
    price:{ type:Number} ,
    location:{ type:String},
    country:{ type: String},
    geometry: {
        type:{
            type: String,
            enum: ["Point"],
            required: true,
        },
        coordinates: {
          type: [Number],
          required:true,
        },
    },
    reviews: [
     {
       type: schema.Types.ObjectId,
       ref: "review",
     },
    ],
    owner: {
      type: schema.Types.ObjectId,
      ref:"User",
    },
});

listingschema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await review.deleteMany({
            _id: { $in: listing.reviews }
        });
    }
});

const listing = mongoose.model("listing" , listingschema);
module.exports = listing;   

