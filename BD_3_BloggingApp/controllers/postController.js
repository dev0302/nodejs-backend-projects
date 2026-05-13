const Post = require("../models/postModel");


exports.createPost = async(req,res) => {
   try {
        // fetch data
        const {title, body} = req.body;

        // create object
        const post = new Post({
            title, body
        });

        // save it to the database
        const savedPost = await post.save();

        res.json({
            post:savedPost
        })

   } catch (error) {
        res.json({
            error:"Cannot create POST"
        })
    }
}

exports.getAllPosts = async(req,res) => {
    try {
        const posts = await Post.find().populate("comments").populate("likes").exec();
        // it can still work woithout .exec() as in async/await mongoose automatically executes it.
        
        res.json({
            AllPosts:posts
        })
    } catch (err) {
        return res.status(500).json({
        success: false,
        message: "Error while fetching posts",
        error: err.message  // or just 'err' to include full error object
});

    }
}