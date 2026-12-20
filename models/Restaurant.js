// TODO: write the schema and model for Restaurant.
// See Part 2 (Data models) on the assignment page.

import mongoose from "mongoose";
import mongoosePaginate from 'mongoose-paginate-v2';


const RestaurantSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [2, "Name must be at least 2 characters"]
        
    },
    address: {
        type: String,
        required: [true, "Address is required"]
    },
    category: {
        type: String,
        required: [true, "Category is required"],
        enum: {
            values: ["khmer", "chinese", "fast-food", "drinks", "other"],
            message: "Category must be khmer, chinese, fast-food, drinks or other"
        }
    },
    phone: {
        type: String,
    },
    rating: {
        type: Number,
        default: 0,
        min: [0,"Rating cannot be below 0"],
        max: [5, "Rating cannot be above 5"]
    },
    isOpen: {
        type: Boolean,
        default: true,
    },

},{
    timestamps: true,
})

RestaurantSchema.plugin(mongoosePaginate);

export const RestaurantModel = mongoose.model('Restaurant', RestaurantSchema);
