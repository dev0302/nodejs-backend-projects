require("dotenv").config();
const express = require("express");
const userRoutes = require("./routes/userRoutes");
const dbConnect = require("./config/database");

const app = express();

// connect to database
dbConnect();

// middleware
app.use(express.json());

// api routes mount
app.use("/routes2",userRoutes);

// start server
const PORT = process.env.PORT
app.listen(PORT, ()=>{
    console.log("Server Started Successfully.");
});
