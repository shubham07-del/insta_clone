const mongoose = require("mongoose")

async function connectToDB(){
   await mongoose.connect(process.env.MONGO_URI)
   console.log("conneted to MongoDB")
}

module.exports = connectToDB