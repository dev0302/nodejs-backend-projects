// Controllers handle the logic when a route is hit.

// import the model
const Todo = require("../models/Todo");

// define route handler
exports.createTodo = async(req,res) => {
    try {
        // extract title and description from request body yani hum jb data bhhjerhe usme yedono jayenge.
        const {title,description} = req.body;

        // creating a new Todo obj and inserting is db.
        const response = await Todo.create({title,description});

        // send a json response with success flag
        res.status(200).json(
            {
            success : true,
            data : response,
            message : "Entry created successfully"
            }
        );

    } catch (err) {
        console.error(err);
        console.log(err);
        res.status(500).json(
            {
                success : false,
                data : "Internal Servar Error",
                message : err.message
            }
        )
    }
}