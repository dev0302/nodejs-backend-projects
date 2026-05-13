// import model
const CommentModel = require("../models/commentModel");
const PostModel = require("../models/postModel");


exports.createComment = async(req,res) => {
    try {
        // fetch data
        const {post, user, body} = req.body;

        // create object
        const commentObject = new CommentModel ({
            post, user, body
        }) ;

        // save object
        const savedComment = await commentObject.save();

        // now to also save in post
        const updatedPost = await PostModel.findByIdAndUpdate(post, {$push : {comments : savedComment._id}}, {new:true}).populate("comments");

        res.status(200).json({
            // success:true,
            message:"Comment Updated",
            post:updatedPost
        });
    } catch (err) {
        res.status(500).json({
            // success:false,
            message:"Comment cannot be Updated!!",
            error:err.message
        });
    }

}