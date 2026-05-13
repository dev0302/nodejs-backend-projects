// import
const mongoose= require("mongoose");
require("dotenv").config();



// create function
const dbConnect = () =>{
    // promise
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("DB Connected Successfully.");
    })
    .catch((err)=>{
        console.log("Error in connecting with DB");
        console.error(err);
    });

}

// export
module.exports = dbConnect;