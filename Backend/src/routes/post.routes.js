const express = require("express");
const postController = require("../controllers/post.controller")

const identifyUser = require("../middlewares/auth.middleware")

const multer = require("multer")
const upload = multer({storage:multer.memoryStorage()})


const postRouter = express.Router();

// POST /api/posts/
postRouter.post("/",upload.single("image"),identifyUser, postController.createPostController);


// GET /api/posts/
postRouter.get("/",identifyUser,postController.getAllPostsController)


// GET /api/posts/details/:postId
postRouter.get("/details/:postId", identifyUser,postController.getPostDetailController)

/**
 * @route POST /api/posts/likes/:postId
 * @description user like a post by post ud
*/
postRouter.post("/likes/:postId",identifyUser, postController.likePostController)


/**
 * @route GET /api/posts/feed
 * @description Fetch all posts available in DB
 * @access private
 */
postRouter.get("/feed", identifyUser, postController.getFeedController)


module.exports = postRouter