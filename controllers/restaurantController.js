import { paginate } from "mongoose-paginate-v2"
import { RestaurantModel } from "../models/Restaurant.js"
import mongoose from "mongoose"

const ALLOWED_CATEGORIES = ["khmer","chinese","fast-food", "drinks", "other"]
const ALLOWED_SORTS = ["rating", "-rating", "name", "-createdAt"]

export const getAllRestaurant = async (req, res) => {
    const page = req.query.page === undefined ? 1 : Number(req.query.page)
    const limit = req.query.limit === undefined ? 10 : Number(req.query.limit)
    const sort = req.query.sort || "-createdAt"
    const category = req.query.category
    const search = req.query.search
    //filte is empty
    const filter = {}

    //Validate: return 400 on the first bad value
    if (!Number.isInteger(page) || page < 1) {
        return res.status(400).json({ success: false, error: "Page must be a positive whole number." })
    }
    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
        return res.status(400).json({ success: false, error: "Limit must be between 1 and 100." })
    }
    if (!ALLOWED_SORTS.includes(sort)) {
        return res.status(400).json({ success: false, error: "Sort must be rating, -rating or name." })
    }
    if (category && !ALLOWED_CATEGORIES.includes(category)) {
        return res.status(400).json({ success: false, error: "Invalid category." })
    }

    //filter logic
    if (category !== undefined && category !== "") {
        filter.category = category
    }

    //search logic
    if (search !== undefined && search !== "") {
    filter.name = {
        $regex: search,   // "name contains this text"
        $options: "i"     // "i" = case-insensitive
    }
    }

    const result = await RestaurantModel.paginate(filter, {page, limit, sort})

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
    })
}

export const getOneRestaurant = async(req, res) => {
    const id = req.params.id

    //check object is valid or not
    const isIdValid = mongoose.isValidObjectId(id)
    if (isIdValid === false) {
        return res.status(400).json({
            success: false,
            error: "Invalid id"
        })
    }

    const restaurant = await RestaurantModel.findById(id)

    //if no result match
    if (restaurant === null){
        return res.status(404).json({
            success: false,
            error: "Restaurant not found"
        })
    }

    //if found the resule
    return res.status(200).json({
        success: true,
        data: restaurant
    })
}

export const createRestaurant = async (req, res) => {
    //if req.body return data, take req.body, if not return {}
    const body = req.body || {}

    const postData = {
        name: body.name,
        category: body.category,
        address: body.address,
        phone: body.phone,
        rating: body.rating,
        isOpen: body.isOpen
    }
    
    try{
        const restaurant = await RestaurantModel.create(postData)

        return res.status(201).json({
            success: true,
            data: restaurant
        })
    } catch(error){

        //fail schema
        if(error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                error: error.message
            })
        }

        //other error, throw global error with status 500
        throw error
    }
}

export  const updateRestaturant = async (req, res) => {
    const id = req.params.id
     //if req.body return data, take req.body, if not return {}
    const body = req.body || {}

    //check object is valid or not
    const isIdValid = mongoose.isValidObjectId(id)
    if (isIdValid === false) {
        return res.status(400).json({
            success: false,
            error: "Invalid id"
        })
    }

    //validation PUT replaces the resource. name, category and address must all be in the body.
    if(body.name === undefined || body.category === undefined || body.address === undefined){
        return res.status(400).json({
            success: false,
            error: "name, category and address are required"
        })
    }

    //don't take rating
    const putData = {
        name: body.name,
        category: body.category,
        address: body.address,
        phone: body.phone,
        isOpen: body.isOpen
    }

    try {
        const restaurant = await RestaurantModel.findByIdAndUpdate(id, putData, {
            //tells MongoDB to give you back the document after the update, not before.
            returnDocument: "after",
            //run schema validation
            runValidators: true
        })

        //if it cannot find the id
        if(restaurant === null) {
            return res.status(404).json({
                success: false,
                error: "Restaurant not found"
            })
        }

        return res.status(200).json({
            success: true,
            data: restaurant
        })


    } catch (error){

        //if schema failed
        if(error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                error: error.message
            })
        }

    }

    throw error
}

// TODO: endpoint 5 - DELETE /api/restaurants/:id
