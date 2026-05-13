// Routes = "Which URL was hit?"
// Controllers = "What should happen when it's hit?"

const Todo = require("../models/Todo");

// route handler
exports.createTodo = async(req, res) => {
    try {
        const {title, description} = req.body;
        const response = await Todo.create({title, description});

        res.status(200).json(
            {
                success:true,
                data:response,
                message:"Entry created Successfully"
            }
        )
        
    } catch (err) {
        console.log(err);
        console.error(err);

        res.status(500).json(
            {
                success:false,
                data:"Internal Server Error.",
                message:err.message
            }
        )
 
    }
}