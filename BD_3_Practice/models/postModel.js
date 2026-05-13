// import modules
const mongoose = require("mongoose");

// define schema
const postSchema = new mongoose.Schema({
    title : {
        type:String,
        required:true
    },
    body : {
        type:String,
        required:true
    },
    likes : [{
        type:mongoose.Schema.Types.ObjectId,
        ref : "LikeModel" 
        // The ObjectId xyz belongs to the LikeModel.
    }],
    comments : [{
        type:mongoose.Schema.Types.ObjectId,
        ref : "CommentModel"
    }]
});

// export module
module.exports = mongoose.model("PostModel", postSchema);