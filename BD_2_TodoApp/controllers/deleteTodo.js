const Todo = require("../models/Todo");

exports.deleteTodo = async(req,res) => {
    try {
        const id = req.params.id;
        const response = await Todo.findByIdAndDelete(id);

        if (!response) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        res.status(200).json(
            {
                success:true,
                data:response,
                message:"Deleted Successfully"
            }
        )
    } catch (error) {
        res.status(500).json(
        {
            success:false,
            data:"Internal Server Error",
            message:error.message
        }
    )
    }
}