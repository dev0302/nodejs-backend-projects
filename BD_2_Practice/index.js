// 1. Load env Variables
require("dotenv").config();

// 2. Import required modules
const express = require('express');

const todoRoutes = require("./routes/todo");

const dbConnect = require("./config/database");

// 3. Create Express app instance
const app = express();

// 4. Connect to MongoDB
dbConnect();

// 5. Middleware to parse incoming JSON
app.use(express.json());

// 6. Mount your API routes
app.use("/api/v1", todoRoutes);

// 7. Default route (optional)
app.get('/',(req,res)=>{
    res.send(`<h1>Todooooo</h1>`)
});

// 8. Define PORT
const PORT = process.env.PORT || 8000;

// 9. Start the server on specified PORT
app.listen(PORT, ()=>{
    console.log("Server Started Successfully.");
});


