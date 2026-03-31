const User = require("../models/User")

const getUsers = async (req, res, next) => {
    const users = await User.find({}, { __v: 0 }).sort({ name: 1 });

    return res.status(200).json({
        message: "Users fetched",
        data: users
    })
}

const getUserById = async (req, res, next) => {
    return res.status(200).json({
        message: `User details fetched successfully`,
        data: req.user
    })
}

const postUsers = async (req, res) => {
    const user = await User.create(req.body);

    return res.status(201).json({
        message: "User created successfully",
        data: user
    });
}

const updateUserData = async (req, res, next) => {
    const { name, age, hobbies } = req.body;
    const user_id = req.params.id;
    let updateStatus;
    let updateData;

    if (name !== undefined || age !== undefined || hobbies !== undefined) {
        updateStatus = await User.updateOne({ _id: user_id }, { $set: { name: name, age: age }, $addToSet: { hobbies: { $each: hobbies } } })

    }

    if (updateStatus.modifiedCount === 0) {
        return res.status(200).json({
            message: "No data updated",
            data: ""
        })
    }

    updateData = await User.findById({ _id: user_id }, { __v: 0 })

    return res.status(200).json({
        message: "User updated successfully",
        data: updateData
    })
}

const deleteUser = (req, res) => {
    const user_id = req.params.id;

    return res.status(200).json({
        message: `User deleted`,
        data: ""
    })
}

module.exports = { getUsers, getUserById, postUsers, updateUserData, deleteUser }