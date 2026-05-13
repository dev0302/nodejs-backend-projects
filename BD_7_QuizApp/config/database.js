const mongoose = require("mongoose");
require("dotenv").config();

const dbConnect = () =>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("Database Connected Successfully");
        
    })
    .catch((err)=>{
        console.log("Error wgile connecting to database");
        console.error(er);
        process.exit(1);
        
    })
}

module.exports = dbConnect;