const User = require("../models/User")
const mongoose = require("mongoose")
const ApiError = require("../utils/ApiError")
let user_id;

const validateCreateUser = async (req, res, next) => {
    const { name, age, hobbies } = req.body;

    if (!name || !age) {
        return next(new ApiError(400, "Name and age required"))
    }

    const userExist = await User.findById({ name: name }, { __v: 0 })

    if (userExist) {
        return next(new ApiError(400, "User Already Exists"))
    }

    next()
}

const validateUserID = async (req, res, next) => {
    user_id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(user_id)) {
        return next(new ApiError(400, "Invalid user id"));
    }

    const userExist = await User.findById({ _id: user_id }, { __v: 0 })

    if (!userExist) {
        return next(new ApiError(404, "User not found"))
    }

    req.user = userExist

    next()

}

module.exports = { validateCreateUser, validateUserID }