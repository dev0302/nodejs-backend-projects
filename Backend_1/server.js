// 1. node js should be installed
// 2. create folder -> copy location
// 3. open cmd -> cd location -> npm init -y
// 4. open folder thorugh vs code.

// Server Instantiate
const express = require('express');
const app = express();

// Middleware
// const bodyParser = require('body-parser');
app.use(express.json()); // Parses JSON and adds to request.body

// Routes 
app.get('/', (req, res) => {
    res.send("hello world");
});

app.post('/api/cars', (req, res) => {
    const { name, brand } = req.body;
    console.log("Name:", name);
    console.log("Brand:", brand);
    res.send("Car submitted successfully.");
});

// Mongoose Setup
const mongoose = require('mongoose');

// MongoDB Connection
// or this 'mongodb://127.0.0.1:27017/DevCars'

// Promise
mongoose.connect('mongodb://localhost:27017/Dev Cars', {
  family: 4 // 👈 Force IPv4 to avoid ::1 (IPv6)
})
.then(() => {
  console.log("MongoDB Connection Successful");
})
.catch((error) => {
  console.error("MongoDB Connection Error:", error);
});


// Start server
app.listen(3000, () => {
    console.log("Server started at port 3000");
});
