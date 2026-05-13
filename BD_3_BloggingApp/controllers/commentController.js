const Comment = require("../models/commentModel");
const Post = require("../models/postModel");

exports.createComment = async(req,res) => {
    try {
        // fetch data from req body
        const {post, user, body} = req.body

        // post is bascially post id vo isliye fetch kri hai taki post mei update krske


        // another method-2
        // create a comment object
        const comment = new Comment ({
            post,user,body
        });

        // save the new comment into the database
        const SavedComment = await comment.save();

        // NOW TO ALSO UPDATE IN POST ARRAY

        // find the post by ID, add the new comment to its comments array
        const updatedPost = await Post.findByIdAndUpdate(post, {$push : {comments: SavedComment._id} }, {new:true})
        .populate("comments")
        .exec();

        // decoding above line:
        // 1. Post is your Mongoose model, created from a Mongoose Schema.
        // 2. findByIdandUpdate : Hey MongoDB, look inside the posts collection and update something there, Finds a document by its _id, Updates it with the given changes, Returns the updated (or original) document
        // 3. Model.findByIdAndUpdate(id, update, options) this is the parameters, now here post contains the id as fetched from req body, can be seen in commentModal.
        // 4. $push is a MongoDB update operator — it adds a value to an array field.
        // 5. { $push: { comments: SavedComment._id } } : “Take the comments array inside the post document, and push (append) this new comment ID into it.”
        // 6. { new: true } : By default, Mongoose returns the old document (before update). But we want the latest version (after update).
        // 7. populate("comments") : “Instead of giving me just comment IDs, go to the comments collection, fetch each referenced comment, and fill their full data here.”
        // Because otherwise, you’d get only comment IDs — not the full comment details. If you want to show the actual comments on the frontend, populate is essential.
        // 8. as in the end the thing which will be returned to the frontend will be as in the res.json{....}.


        res.json({
            post: updatedPost
        });

        
    } catch (err) {
        return res.status(500).json({
            message : "Error while creating comment",
            error:err.message

        });
        
    }
}