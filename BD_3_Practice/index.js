// app instanteate [import modules]
const express = require('express');
const dbConnect = require('./config/database');
const blogRoutes = require('./routes/blogRoutes');
require("dotenv").config();

// run app
const app = express();

// middle ware
app.use(express.json());

// connect db
dbConnect();

// route mount
app.use("/api/v1",blogRoutes);

// start server
const PORT = process.env.PORT;

app.listen(PORT, (req,res)=>{
    console.log("Server started Successfully.");
});


// get req at homepage
app.get('/',(req,res)=>{
    res.send("This is homepage of DB Practice-3")
})