const postModel = require("../models/posts.model");
const likeModel = require("../models/likes.model")
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");


const imageKit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

const createPostController = async function (req, res) {

    if (!req.file) {
    return res.status(400).json({
      message: "No file uploaded",
    });
  }

  const file = await imageKit.files.upload({
      file: await toFile(Buffer.from(req.file.buffer), 'file'),
      fileName:"test",
      folder:"Cohort-2-insta-clone"
  })


  const post = await postModel.create({
    caption: req.body.caption,
    img_url:file.url,
    user: req.user.id,
  });
  res.status(201).json({
    message: "Post created successfully.",
    post,
  });
};

const getAllPostsController = async function (req, res) {

  const userId = req.user.id
  const posts = await postModel.find({
    user: userId,
  });

  res.status(200).json({
    message: "posts fetched successfully.",
    posts,
  });
};

const getPostDetailController = async function (req, res) {

  const userId = req.user.id
  const postId = req.params.postId;

  const post = await postModel.findById(postId);
  if (!post) {
    return res.status(404).json({
      message: "Post not found.",
    });
  }

  const isValidUser = post.user.toString() === userId;
  if (!isValidUser) {
    return res.status(403).json({
      message: "Forbidden content.",
    });
  }

  return res.status(200).json({
    message: "Post fetched successfully.",
    post,
  });
};

const likePostController = async function(req,res){
  const postId = req.params.postId
  const username = req.user.username

  const post = await postModel.findById(postId)

  if(!post){
    return res.status(404).json({
      message:"Post not found"
    })
  }

    const isLiked = await likeModel.findOne({
    post:postId,
    user:username
  })

  if(isLiked){
    return res.status(200).json({
      message:"You are already liked this post"
    })
  }

 
  const like = await likeModel.create({
    post:postId,
    user:username
  })

 return res.status(201).json({
    message:`Post liked successfully`,
    like
  })
}


const getFeedController = async function(req,res){

  const user = req.user
  const post = await Promise.all((await postModel.find().populate("user").lean())
  .map(async (post)=>{
    const isLiked = await likeModel.findOne({
      post:post._id,
      user:user.username,
    })

    post.isLiked = !!isLiked;
    console.log(`Post ${post._id} isLiked: ${post.isLiked} (Found: ${isLiked ? 'yes' : 'no'})`);

    return post
  }))

  res.status(200).json({
    message:"Posts fetched successfully.",
    post
  })
}

module.exports = {
  createPostController,
  getAllPostsController,
  getPostDetailController,
  likePostController,
  getFeedController
};
