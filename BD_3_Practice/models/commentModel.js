// import mongoose
const mongoose = require("mongoose");

// define schema
const commentSchema = new mongoose.Schema({
    post : {
        type : mongoose.Schema.Types.ObjectId, //Post model id, to connect with Post
        ref : 'PostModel' //PostModel
    },

    user : {
        type : String,
        required : true
    },

    body : {
        type : String,
        required : true
    }
});

// export controller
module.exports = new mongoose.model("CommentModel", commentSchema);