const mongoose = require('mongoose');


// npm i dotenv
require("dotenv").config(); //issey jo bhi .env mei difned pra hoga vo load hoajyega process object ke andar.

// function that establish connection between application and databse
const dbConnect = ()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=> console.log("DB connection successfull."))
    .catch((error)=>{
        console.log("Issue in DB connection");
        console.error(error.message);
        process.exit(1);
        
    });
}

module.exports = dbConnect;