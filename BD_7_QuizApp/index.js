const express = require("express");
const dbConnect = require("./config/database");
require("dotenv").config();
const quizRoutes = require("./routes/quizRoutes");

// create instance
const app = express();

// connect to db
dbConnect();

// middlewares to parse json
app.use(express.json());

// to mount api routes
app.use("/quiz",quizRoutes);

// default route
app.get("/",(req,res)=>{
    res.send("<h1>Welcome Back to the journey....</h1>");
})


const PORT = process.env.PORT;
app.listen(PORT,()=>{
    console.log("Server started successfully at port : ",PORT);
})

