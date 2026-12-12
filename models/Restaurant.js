// TODO: write the schema and model for Restaurant.
// See Part 2 (Data models) on the assignment page.

import mongoose from "mongoose";


const RestaurantSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    }
},{
    timestamps: true,
})

export const RestaurantModel = mongoose.model('Restaurant', RestaurantSchema);