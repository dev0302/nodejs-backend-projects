// Authorization
require("dotenv").config();
const jwt = require("jsonwebtoken");
const User = require("../models/user");


// handlers

// for auth
exports.auth = async(req,res,next) => {
    try {
        // fetch token
        const token = req.body.token;

        // if token not found
        if (!token) {
            return res.status(400).json({
                success:false,
                message:"Token not found."
            });
        };

        // otherwise
        // verify token
        try {
            // verify and decode token
            const decode = jwt.verify(token, process.env.JWT_SECRET);

            // add this payload data to req for further use
            req.user = decode;
            

        } catch (err) {
            // invalid token
            return res.status(400).json({
                success:false,
                message:"Invalid Token.",
                error:err.message
            });
        };

        next();
        
    } catch (err) {
        return res.status(400).json({
                success:false,
                message:"Something went wrong while verifying the token.",
                error:err.message
            });
    };
};


// for isStudent
exports.isStudent = async(req,res,next) => {
    try {
        // check role
        if (req.user.role != "Student") {
            // if not the required role
            return res.status(400).json({
                success:false,
                message:"Not Allowed!, Protected route for Students only."
            });
        };

        // otherwise as it will be student
        next();
        
    } catch (err) {
        return res.status(400).json({
                success:false,
                message:"User role cannot be verified.",
                error: err.message
        });
    };
};


// for isAdmin
exports.isAdmin = async(req,res,next) => {
    try {
        // check role
        if (req.user.role != "Admin") {
            // if not the required role
            return res.status(400).json({
                success:false,
                message:"Not Allowed!, Protected route for Admins only."
            });
        };

        // otherwise as it will be Admin
        next();
        
    } catch (err) {
        return res.status(400).json({
                success:false,
                message:"User role cannot be verified.",
                error: err.message
        });
    };
};