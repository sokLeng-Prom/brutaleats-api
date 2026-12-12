// TODO: create the router. See Part 4, endpoints 1-5.
import express from "express";
import { getAllRestaurant } from "../controllers/restaurantController.js";

const RestaurantRoute = express.Router()

RestaurantRoute.get('/', getAllRestaurant)

export default RestaurantRoute