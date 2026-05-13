const Todo = require("../models/Todo");

exports.updateTodo = async(req,res) => {
    try {
        // another method to fetch id
        const {id} = req.params; //const id = req.params.id;
        const {title, description} = req.body;

        const response = await Todo.findByIdAndUpdate(id, {title, description, updatedAt:Date.now()}
        );

        res.status(200).json(
            {
                success:true,
                data:response,
                message:"Updated Successfully"
            }
        )

    } catch (error) {
        console.log(error);
        console.error(error);
        
        res.status(500).json(
            {
                success:false,
                data:"Internal server error",
                message:error.message
            }
        );
    }
}