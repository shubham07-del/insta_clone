const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true, "With this username user already exist"],
        required:[true, "Username is required."]
    },
    email:{
        type:String,
        unique:[true, "With this email user already exist"],
        required:[true, "Email is required."]
    },
    password:{
        type:String,
        required:[true, "Password is required"],
        select:false
    },
    bio:String,
    profileImage:{
        type:String,
        default:"https://ik.imagekit.io/json/default-profile.webp?updatedAt=1781330201611"
    }

})


const userModel = mongoose.model("users", userSchema)

module.exports = userModel