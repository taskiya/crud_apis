const User = require("../models/User")
const mongoose = require("mongoose")
const ApiError = require("../utils/ApiError")
let user_id;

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

const validateUserFields = async (req, res, next) => {

    const { name, email, age, hobbies } = req.body;

    const errors = {};

    const addError = (field, message, value) => {
        if (!errors[field]) {
            errors[field] = {
                message,
                path: field,
                value
            };
        }
    };

    // Name
    if (!name) {
        addError("name", "Name is required", name);
    }

    // Age
    if (age === undefined) {
        addError("age", "Age is required", User.aggregate, age);
    } else {
        const parsedAge = Number(age);

        if (isNaN(parsedAge)) {
            addError("age", "Age must be a number", age);
        } else {
            if (parsedAge < 0) {
                addError("age", "Invalid age format", age);
            }
            if (parsedAge < 18) {
                addError("age", "Age must be at least 18", age);
            }
        }
    }


    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || email === undefined) {
        addError("email", "Email is required", email);
    } else if (!emailRegex.test(email)) {
        addError("email", "Invalid email format", email);
    }

    // Hobbies
    if (!Array.isArray(hobbies) || hobbies.length === 0) {
        addError("hobbies", "At least 1 hobby is required", hobbies);
    }

    if (Object.keys(errors).length > 0) {
        return next(new ApiError(400, "Validation failed", errors, "custom"));
    }

    next()

}

module.exports = { validateUserID, validateUserFields }