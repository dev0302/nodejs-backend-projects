// 1.
require("dotenv").config();

// 2.
const express = require('express');
const dbConnect = require("./config/database");
const blogRoutes = require("./routes/blogRoutes")


dbConnect();

// 3.
const app = express();

// 
app.use(express.json());

// 
app.use("/api/v1", blogRoutes);

// 8.
const PORT = process.env.PORT;
app.listen(PORT, ()=>{
    console.log("Server Started Succesfully");
});

