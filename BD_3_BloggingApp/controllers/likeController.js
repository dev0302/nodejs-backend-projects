const Like = require("../models/likeModel");
const Post = require("../models/postModel");


exports.createLike = async(req,res) => {
    try {
        // fetch data
        const {post, user} = req.body;

        // create object
        const like = new Like ({
            post, user
        })

        // save to database
        const savedLike = await like.save();

        // now also need to save it to the post likes array
        const updatedPost = await Post.findByIdAndUpdate(post, {$push : {likes:savedLike._id} }, {new:true}).populate("likes").exec();

        res.json({
            success:true,
            post:updatedPost
        });

    } catch (err) {
        res.json({
            success:false,
            message:"Cant create like",
            error:err.message
        })
    }
}

exports.unlikePost = async(req,res) => {
    try {

        const {post, like } = req.body;

        //  Find one document where post = givenPostId and user = givenUserId, Delete it, Return the deleted document (or null if not found).
        // This query is saying: "Find a like document where: post field equals the post value from the request_id (the MongoDB ID of the like) equals the like value from the requestThen delete that document."
        const deletedLike = await Like.findOneAndDelete({post:post, _id:like});

        if (!deletedLike) {
        return res.status(404).json({
            success: false,
            message: "Like not found or already removed"
        });
        }


        // now also update post collection
        const updatePost = await Post.findByIdAndUpdate(post, {$pull : {likes: deletedLike._id} }, {new:true});

        res.status(200).json({
            success:true,
            post:updatePost
        })
        
    } catch (err) {
        res.status(500).json({
            success:false,
            message:"Error in deleting like",
            error:err.message
        })
    }
    
}








// dummy controller
exports.dummyPage = (req,res) => {
    res.send("This is duumy page.")
};