// Server Instanteate
const express = require("express");
const app = express();

// load config from env file
require("dotenv").config();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.get('/', (req,res)=>{
    res.send(`<h1>HOMEPAGEEEE</h1>`)
});
// // middleware
const dbConnect = require("./config/database");
dbConnect();

// // import routes for todo api
const todoRoutes = require("./routes/todos");

// // mounting the todo api routes (url)
app.use("/api/v1", todoRoutes);

// Server Start
app.listen(PORT, ()=>{
    console.log(`server is started successfully at port ${PORT}` );
})

// dotenv ka issue db bhi isilie connect ni hora
// mtlb kya krskte hau fhur ab?
// mai apne project dekhra ek min usme kese dotenv use kia
// wait dotenv work toh shi krra h