// TODO: write the schema and model for Order (and the embedded OrderItem).
// See Part 2 (Data models) on the assignment page.

import mongoose from "mongoose";

const OrderItemSchema = mongoose.Schema(
  {
    menuItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MenuItem",
      required: [true, "Menu item is required"],
    },
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Minimum Quantity is 1"],
      validate: {
        validator: function (value) {
          return Number.isInteger(value);
        },
        message: "Quantity must be whole number",
      },
    },
  },
  {
    timestamps: true,
    _id: false,
  },
);

const OrderSchema = mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, "Customer Name is required"],
    },
    customerPhone: {
      type: String,
      required: [true, "Customer Phone is required"],
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: [true, "Restaurant is required"],
    },
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
    },
    items: {
      type: [OrderItemSchema],
      required: true,
      validate: {
        validator: function (value) {
          return value.length >= 1;
        },
        message: "Order needs at least one item",
      },
    },
    total: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: {
        values: ["pending", "preparing", "delivered", "cancelled"],
        message: "Invalid status",
      },
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

OrderSchema.plugin(mongoosePaginate);

export const OrderModel = mongoose.model("Order", OrderSchema);
