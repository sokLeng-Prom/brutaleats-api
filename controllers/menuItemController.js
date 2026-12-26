// TODO: write the controller functions. See Part 5, endpoints 6-10.
import { MenuItemModel } from "../models/MenuItem.js";
import mongoose from "mongoose";
import { RestaurantModel } from "../models/Restaurant.js";

const ALLOWED_SORTS = ["price", "-price"];

export const listMenuItems = async (req, res) => {
  const page = req.query.page === undefined ? 1 : Number(req.query.page);
  const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);
  const sortInput = req.query.sort;
  let sort = "price";
  const restaurant = req.query.restaurant;
  const isAvailable = req.query.isAvailable;
  const minPrice = req.query.minPrice;
  const maxPrice = req.query.maxPrice;

  //validatiion
  if (!Number.isInteger(page) || page < 1) {
    return res
      .status(400)
      .json({ success: false, error: "Page must be a positive whole number." });
  }
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return res
      .status(400)
      .json({ success: false, error: "Limit must be between 1 and 100." });
  }
  //check if sort criteria other than Allowed sorts
  //price is from cheapest to highest, -price is from highest to cheapest
  if (sortInput !== undefined) {
    if (!ALLOWED_SORTS.includes(sortInput)) {
      return res.status(400).json({
        success: false,
        error: "Sort must be price or -price",
      });
    }
    sort = sortInput;
  }
  if (
    restaurant !== undefined &&
    mongoose.isValidObjectId(restaurant) === false
  ) {
    return res
      .status(400)
      .json({ success: false, error: "Invalid restaurant id" });
  }
  if (minPrice !== undefined && isNaN(Number(minPrice))) {
    return res
      .status(400)
      .json({ success: false, error: "minPrice must be a number" });
  }
  if (maxPrice !== undefined && isNaN(Number(maxPrice))) {
    return res
      .status(400)
      .json({ success: false, error: "maxPrice must be a number" });
  }

  if (
    isAvailable !== undefined &&
    isAvailable !== "true" &&
    isAvailable !== "false"
  ) {
    return res
      .status(400)
      .json({ success: false, error: "isAvailable must be true or false" });
  }

  //filter is empty
  //build fiter
  const filter = {};

  if (restaurant !== undefined) {
    filter.restaurant = restaurant;
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {}; // one object for both bounds
    if (minPrice !== undefined) {
      filter.price.$gte = Number(minPrice); // price >= minPrice
    }
    if (maxPrice !== undefined) {
      filter.price.$lte = Number(maxPrice); // price <= maxPrice
    }
  }

  if (isAvailable !== undefined) {
    if (isAvailable === "true") {
      filter.isAvailable = true;
    } else {
      filter.isAvailable = false;
    }
  }

  //query response
  const result = await MenuItemModel.paginate(filter, { page, limit, sort });

  res.json({
    success: true,
    data: result.docs,
    pagination: {
      page: result.page,
      limit: result.limit,
      total: result.totalDocs,
      totalPages: result.totalPages,
      hasNextPage: result.hasNextPage,
      hasPrevPage: result.hasPrevPage,
    },
  });
};

export const getOneMenu = async (req, res) => {
  const id = req.params.id;

  //check id validation
  const isValid = mongoose.isValidObjectId(id);
  if (isValid === false) {
    return res.status(400).json({
      success: false,
      error: "Invalid id",
    });
  }

  //find restaurant by id
  const menuItem = await MenuItemModel.findById(id).populate(
    "restaurant",
    "name address",
  );

  //not found
  if (menuItem === null) {
    return res.status(404).json({
      success: false,
      error: "Menu item not found",
    });
  }

  //found
  return res.status(200).json({
    success: true,
    data: menuItem,
  });
};

//Create Menu
export const createMenu = async (req, res) => {
  const body = req.body || {};

  //prepare schema for posting
  const postData = {
    name: body.name,
    description: body.description,
    price: body.price,
    restaurant: body.restaurant,
  };

  //valiation restaurant id
  if (postData.restaurant !== undefined) {
    const isValid = mongoose.isValidObjectId(postData.restaurant);
    if (isValid === false) {
      return res.status(400).json({
        success: false,
        error: "Invalid restaurant id",
      });
    }

    const restaurant = await RestaurantModel.findById(postData.restaurant);
    if (restaurant === null) {
      return res.status(404).json({
        success: false,
        error: "Restaurant not found",
      });
    }
  }

  //validation on data schema
  try {
    const menuItem = await MenuItemModel.create(postData);

    // 4. Success
    return res.status(201).json({
      success: true,
      data: menuItem,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        error: error.message,
      });
    }
    throw error;
  }
};

//patch price
export const updateMenu = async (req, res) => {
  const id = req.params.id;
  const body = req.body || {};

  //validation id format
  const isValid = mongoose.isValidObjectId(id);
  if (isValid === false) {
    return res.restaurant(400).json({
      success: false,
      error: "Invalid id",
    });
  }

  //find the menu id
  const menuItem = await MenuItemModel.findById(id);
  if (menuItem === null) {
    return res.status(404).json({
      success: false,
      error: "Menu item not found",
    });
  }

  //change field that we sent beside restaurant
  if (body.name !== undefined) {
    menuItem.name = body.name;
  }
  if (body.description !== undefined) {
    menuItem.description = body.description;
  }
  if (body.price !== undefined) {
    menuItem.price = body.price;
  }
  if (body.isAvailable !== undefined) {
    menuItem.isAvailable = body.isAvailable;
  }

  //run schema validation price>=0.5...
  // try {
  //   //save in db
  //   await menuItem.save();

  //   return res.status(200).json({
  //     success: true,
  //     data: menuItem,
  // });
  try {
    //save in db
    await menuItem.save();

    return res.status(200).json({
      success: true,
      data: menuItem,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        error: error.message,
      });
    }
    throw error;
  }
};
