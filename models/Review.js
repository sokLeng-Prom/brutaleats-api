// TODO: write the schema and model for Review.
// See Part 2 (Data models) on the assignment page.

import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const ReviewSchema = mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: [true, "Restaurant is required"],
    },
    customerName: {
      type: String,
      required: [true, "Customer Name is required"],
    },
    rating: {
      type: Number,
      required: [true, "Rating is required"],
      min: [1, "Rating must be between 1 and 5"],
      max: [5, "Rating must be between 1 and 5"],
    },
    comment: {
      type: String,
      maxlength: [500, "Comment must be at most 500 characters"],
    },
  },
  {
    timestamps: true,
  },
);

ReviewSchema.plugin(mongoosePaginate);
export const ReviewModel = mongoose.model("Review", ReviewSchema);
