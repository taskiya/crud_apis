const express = require("express");
const router = express.Router();
const { getUsers, getUserById, postUsers, updateUserData, deleteUser, updateUserData2 } = require("../controllers/users.controller")
const { validateUserID, validateUserFields } = require("../middleware/validateUser.middleware")
const asyncWrapper = require("../utils/asyncWrappers")

router.get("/", asyncWrapper(getUsers))

router.get("/:id", validateUserID, asyncWrapper(getUserById))

router.post("/", asyncWrapper(postUsers))

router.put("/:id", [validateUserID, validateUserFields], asyncWrapper(updateUserData))

// router.put("/update/:id", validateUserFields,asyncWrapper(updateUserData2))

router.delete("/:id", asyncWrapper(deleteUser))

module.exports = router