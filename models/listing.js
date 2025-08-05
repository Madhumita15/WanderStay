const mongoose = require("mongoose");
const Review = require("./review");
const { required } = require("joi");

const listingSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        url: {
            type: String, 
        },
        filename: {
            type: String
        }
    },
    price: {
        type: Number
    },
    location: {
        type: String
    },
    country:{
        type: String
    },
    category: {
        type: String,
        enum: [ "Trending", "Mountain" , "Castles", "Amazing Pools", "Arctic", "Farms", "Camping", "Doms", "Boats"  ]
    },
    reviews:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Review"
    }],
    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    geometry: {
          type: {
            type: String, // Don't do `{ location: { type: String } }`
            enum: ['Point'], // 'location.type' must be 'Point'
            required: true
         },
         coordinates: {
            type: [Number],
            required: true
        }
    }

    
})

listingSchema.post("findOneAndDelete", async(listing)=>{
    if(listing.reviews.length){
       let result =  await Review.deleteMany({_id: {$in: listing.reviews}})
       console.log(result)
    }
})

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing
