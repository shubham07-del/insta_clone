const express = require("express")
const userController = require("../controllers/user.controller")
const identifyUser = require("../middlewares/auth.middleware")

const userRouter = express.Router()

// POST /api/users/follow/:username
userRouter.post("/follow/:username", identifyUser,userController.followUserController)

// POST /api/users/unfollow/:username
userRouter.post("/unfollow/:username",identifyUser,userController.unfollowUserController)
module.exports = userRouter