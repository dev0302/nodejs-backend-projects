require("dotenv").config();
const express = require("express");
const dbConnect = require("./config/database");
const fileUpload = require("express-fileupload");
const cloudinaryConnect = require("./config/cloudinary");
const userRoutes = require("./routes/FileUpload");

const app = express();

// middlewares
app.use(express.json());
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: "./tempUploads/"
})
);

// connect to database
dbConnect();

// connect to cloudinary
cloudinaryConnect();

// api routes mount
app.use("/upload",userRoutes);

// start server
const PORT = process.env.PORT
app.listen(PORT, ()=>{
    console.log("Server Started Successfully.");
});
