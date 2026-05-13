// import the model
const { json } = require("express");
const Todo = require("../models/Todo");

exports.getTodo = async(req,res) => {
    try {
        // fetch all todo items from database
        const response = await Todo.find({});
        // response
        res.status(200).json(
            {
                success:true,
                data:response,
                message:"Entire todo data is fetched"
            }
        );
        
    } catch (error) {
        console.log(error);
        console.error(error);
        
        res.status(500).json(
            {
                success:false,
                data:"Internal server error",
                message:error.message
            }
        )
    }
}

exports.getTodoById = async(req,res) => {
    try {
        // fetching data by single id using inbuilt functions.
    const id = req.params.id;
    
    const response = await Todo.findById(id); 
    // const response = await Todo.findById( {_id: id} ); --> also correct

    // data given not found
    if(!response){
        return res.status(404),json(
            {
                success:false,
                message:"no data found with given id"
            }
        );
        
    }

    // data found
    res.status(200).json( {
        success:true,
        data:response,
        message:`Todo ${id} data successfully fetched.`
    });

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