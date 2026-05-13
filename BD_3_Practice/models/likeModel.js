// import mongoose
const mongoose = require("mongoose");

// define schema
const likeSchema = new mongoose.Schema({
    post : {
        post : mongoose.Schema.Types.ObjectId,
        ref : "PostModel"
    },

    user : {
        type : String
    }
})

// export controller
module.exports = new mongoose.model("LikeModel", likeSchema);