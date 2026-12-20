// TODO: create the router. See Part 4, endpoints 1-5.
import express from "express";
import { getAllRestaurant, getOneRestaurant, createRestaurant, updateRestaturant } from "../controllers/restaurantController.js";

const RestaurantRoute = express.Router()

RestaurantRoute.get('/', getAllRestaurant)
RestaurantRoute.get('/:id', getOneRestaurant)
RestaurantRoute.post('/', createRestaurant)
RestaurantRoute.put('/:id', updateRestaturant)

// TODO: endpoint 5 - DELETE /api/restaurants/:id

export default RestaurantRoute