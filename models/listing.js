const mongoose = require("mongoose");
const Review = require("./review.js");
const Schema = mongoose.Schema;

const ListingSchema = new Schema({
    title: {
        type: String,
        required : true,
    },
    description: String,
    image: {
        // FIX: Changed from Object to String
        filename: String, 
        url: String
    },
    price: {
        type: Number,
        required: true,
        min: [0, "Price must be a positive number!"] 
    },
    location: {
        type: String,
        required: true,
        // The regex below allows ONLY upper/lowercase letters and spaces
        match: [/^[a-zA-Z\s]+$/, 'Location name should only contain letters']
    },
    country: {
        type: String,
        required: true,
        // The regex below allows ONLY upper/lowercase letters and spaces
        match: [/^[a-zA-Z\s]+$/, 'Country name should only contain letters']
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    }
});

ListingSchema.post("findOneAndDelete", async (listing)=>{
    if(listing) {
        await Review.deleteMany({_id:{$in: listing.reviews}});
    }
})

const Listing = mongoose.model("Listing", ListingSchema);
module.exports = Listing;