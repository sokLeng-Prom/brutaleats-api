// TODO: write the controller functions. See Part 5, endpoints 6-10.
import { MenuItemModel } from "../models/MenuItem.js";

const ALLOWED_SORTS = ["price", "-price"];

export const listMenuItems = async (req, res) => {
  const page = req.query.page === undefined ? 1 : Number(req.query.page);
  const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);
  const sortInput = req.query.sort;
  let sort = "price";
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
