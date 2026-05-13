import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/DevAuthApp").then(() =>
    console.log("Connected to MongoDB")
);

// Import routes
import formRoute from "./routes/form.js";
app.use("/api/form-submit", formRoute);

app.listen(3000, () => console.log("Server running on port 5000"));
