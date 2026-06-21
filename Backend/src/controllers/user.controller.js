const followModel = require("../models/follow.model")

async function followUserController(req, res) {
    const followerUsername = req.user.username
    const followeeUsername = req.params.username

    if(followeeUsername === followerUsername){
        return res.status(400).json({
            message:"You can not follow yourself."
        })
    }


    const isFollowerExist = await followModel.findOne({
        username:followeeUsername
    })
    if(!isFollowerExist){
        return res.status(404).json({
            message:"User you are trying to follow does not exist"
        })
    }
    const isAlreadyFollows = await followModel.findOne({
        follower:followerUsername,
        followee:followeeUsername
    })

    if(isAlreadyFollows){
        return res.status(200).json({
            message:`You are already folowing ${followeeUsername}`,
            follow:isAlreadyFollows
        })
    }
    const followRecord = await followModel.create({
        follower:followerUsername,
        followee:followeeUsername
    })

    res.status(201).json({
        message:`You are now followeing ${followeeUsername}`,
        follow:followRecord
    })
}


async function unfollowUserController(req,res){
    const followerUsername = req.user.username
    const followeeUsername = req.params.username

    const isFollowing = await followModel.findOne({
        followee:followeeUsername,
        follower:followerUsername
    })

    if(!isFollowing){
        return res.status(200).json({
            message:`You are not following ${followeeUsername}`
        })
    }

    await followModel.findByIdAndDelete(isFollowing._id)
    res.status(200).json({
        message:`You have unfollowed ${followeeUsername}`
    })
 
}
module.exports = { followUserController , unfollowUserController};
