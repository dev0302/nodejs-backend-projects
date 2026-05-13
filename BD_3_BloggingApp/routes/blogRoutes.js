const express = require('express');
const router = express.Router();

// import controller
const { dummyPage, createLike, unlikePost } = require('../controllers/likeController');
const { createComment } = require('../controllers/commentController');
const { createPost, getAllPosts } = require('../controllers/postController');


// mount routes
router.get("/dummy",dummyPage);
router.post("/comments/create", createComment);
router.post("/posts/create", createPost);
router.get("/posts", getAllPosts);
router.post("/likes/create", createLike);
router.delete("/likes/unlike", unlikePost);

module.exports = router;