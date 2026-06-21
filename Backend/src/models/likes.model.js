const mongoose = require("mongoose");

const likeSchema = new mongoose.Schema({
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "posts",
    required: [true, "Post id required for like"],
  },
  user: {
    type: String,
    required: [true, "Username required for like"],
  },
},{timestamps:true});


const likeModel = mongoose.model("likes", likeSchema)
likeSchema.index({post:1, user:1}, {unique:true})

module.exports = likeModel