// TODO: write the schema and model for Driver.
// See Part 2 (Data models) on the assignment page.

import mongoose from "mongoose";

const DriverSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
      unique: true,
    },
    vehicle: {
        type: String,
        required: [true, "Vehicle is required"],
        enum: {
            values: ["motorbike", "tuktuk", "car"],
            message: "Vehicle must be motorbike, tuktuk, car."
        }
    },
    isAvailable: {
        type: Boolean,
        default: true
    }


    // name: {
    //     type: String,
    //     required: [true, "Name is required"],
    //     trim: true,
    //     minlength: [2, "Name must be at least 2 characters"]

    // },
  },
  {
    timestamps: true,
  },
);

DriverSchema.plugin(mongoosePaginate);

export const DriverModel = mongoose.model("Driver", DriverSchema);
