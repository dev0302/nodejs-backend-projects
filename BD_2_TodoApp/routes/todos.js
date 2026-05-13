const express = require('express');
const router = express.Router();

// import controller
const {createTodo} = require("../controllers/createTodo");
const {getTodo, getTodoById} = require("../controllers/getTodo");
const { updateTodo } = require('../controllers/updateTodo');
const { deleteTodo } = require('../controllers/deleteTodo');

// define API Route-1
router.post("/createTodo", createTodo);
// router.post(path, controller) path ko controller sath map krvadiya.

// define API Route-2
router.get("/getTodos", getTodo);

// define API Route-3
router.get("/getTodos/:id", getTodoById);

// define API Route-4
router.put("/updateTodo/:id", updateTodo);

// define API Route-5
router.delete("/deleteTodo/:id", deleteTodo);

module.exports = router;