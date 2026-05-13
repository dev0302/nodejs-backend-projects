// route instanteate
const express = require("express");
const router = express.Router();

// route import
const { createComment } = require("../controllers/commentController");

// route create
router.post("/comments/create", createComment);

// route export
module.exports = router;
