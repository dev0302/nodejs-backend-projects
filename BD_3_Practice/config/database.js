require('dotenv').config();
const mongoose = require('mongoose');


const dbConnect = () => {
    // promise
    mongoose.connect(process.env.DATABASE_URL)
    .then( ()=>{
        console.log("DB Connected Successfully.");
    } )
    .catch( (err)=>{
        console.log("DB cant be connected");
        console.error(err);
    } );
}

module.exports = dbConnect;