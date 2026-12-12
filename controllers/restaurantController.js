import { RestaurantModel } from "../models/Restaurant.js"

// TODO: write the controller functions. See Part 4, endpoints 1-5.
export const getAllRestaurant = async (req,res) => {
    const restaurants = await RestaurantModel.find()
    res.json({success: true, data: restaurants})
}