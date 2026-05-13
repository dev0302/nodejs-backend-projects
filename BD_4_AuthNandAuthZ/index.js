// 07/07/2025
// In this code Authentication and Authorization has been done
// 1. Authentication --> creating model User.js --> creating Auth.js Controller --> creating routes --> Testing.
// 2. Authorization --> creating middleware Authz.js --> Creating Protected routes --> Testing.

// app instantate
const express = require("express");
const cookieParser = require("cookie-parser");
const dbConnect = require("./config/database");
const userRoutes = require("./routes/userRoutes");
require("dotenv").config();
const app = express();



// database connect
dbConnect();

// middleware
app.use(express.json());
app.use(cookieParser());

// user route
app.use("/routes", userRoutes);

// server start
app.listen(process.env.PORT,()=>{
    console.log("Server Started Successfully.");  
})
