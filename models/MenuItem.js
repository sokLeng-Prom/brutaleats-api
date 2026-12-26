// TODO: write the schema and model for MenuItem.
// See Part 2 (Data models) on the assignment page.

import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const MenuItemSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0.5, "Price must be at least 0.5"],
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: [true, "Restaurant is required"],
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

MenuItemSchema.plugin(mongoosePaginate);

export const MenuItemModel = mongoose.model("MenuItem", MenuItemSchema);
