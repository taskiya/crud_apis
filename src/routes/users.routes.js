const express = require("express");
const router = express.Router();
const { getUsers, getUserById, postUsers, updateUserData, deleteUser } = require("../controllers/users.controller")
const { validateCreateUser, validateUserID } = require("../middleware/validateUser.middleware")
const asyncWrapper = require("../utils/asyncWrappers")

router.get("/", asyncWrapper(getUsers))

router.get("/:id", validateUserID, asyncWrapper(getUserById))

router.post("/", validateCreateUser, asyncWrapper(postUsers))

router.put("/:id", validateUserID, asyncWrapper(updateUserData))

router.delete("/:id", asyncWrapper(deleteUser))

module.exports = router