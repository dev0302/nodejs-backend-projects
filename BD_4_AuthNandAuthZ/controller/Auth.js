const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../model/user");
const jwt = require("jsonwebtoken");
require("dotenv").config();


// Authentication--> "Who you are."

// signup route handler
exports.signup = async(req,res) => {
    try {
        // fetch data
        const {name, email, password, role} = req.body;
        

        // check if user already exists This line checks in your MongoDB database (using Mongoose) if there’s already a user with the provided email.
        // User is your Mongoose model — connected to a MongoDB collection (like users).
        // FindOne -> "Find one document in the users collection where the email field matches the value provided in req.body.email."


        const exisingUser = await User.findOne({email});
        // if exists
        if (exisingUser) {
            // return (end here)
            return res.status(401).json({
                success : false,
                message : "User already exists."
            });
        }

        // otherwise
        // hash password
        let hashPassword;
        try {
            hashPassword = await bcrypt.hash(password, 10); //here 10 is rounds

        } catch (error) {
            return res.status(400).json({
                success : false,
                message : "Error in hashing password."
            });
        }

        // now create entry for user in database
        // remember, store the new hashed password
        const response = await User.create({
            name, email, password:hashPassword, role
        });

        return res.status(200).json({
                success : true,
                message : "User Created Successfully."
        });


    } catch (err) {
        return res.status(500).json({
                success : false,
                message : "User cannot be created please try again.",
                error:err.message

        });
    }
}

// login handler
exports.login = async(req,res) => {
    try {
        // fetch data
    const {email, password} = req.body;

    // check validation
    if (!email || !password ) {
        return res.status(400).json({
            success:false,
            message:"Username or Password cannot be empty."
        });
    }

    // check for registered user
    let user = await User.findOne({email});
    // if not a registered user
    if (!user) {
        return res.status(401).json({
            success:false,
            message:"User not registered."   
        });
    }

    // otherwise if registered
    // verify password and generate a jws token

    const payload = {
        email:user.email,
        id:user._id,
        role:user.role
    }

    // bcrypt.compare(plainText, hashedPassword):

    // bcrypt takes the plain password entered by the user Then it applies the same hash algorithm (with the same salt that was used originally) And compares the resulting hash to the stored hash (user.password)

    if (await bcrypt.compare(password, user.password)) {
        // password match
        // 1. creating jwt token (install required)
        let token = jwt.sign(payload, process.env.JWT_SECRET,{expiresIn:"2h"});

        // now i want in response after success, token will include in that and password is hidden so to do that first need to convert to js plain object
        
        user = user.toObject();  // Convert to plain JS object
        user.token = token;
        user.password = undefined;

        // 2. creating cookies
        const options = {
            expires : new Date (Date.now() + 3 * 24 * 60 * 60 * 1000), //in ms

            httpOnly:true, //This makes the cookie inaccessible to JavaScript on the client (e.g., document.cookie).

            secure: false
        }
        // cookie = (cookie ka naam, cookie ka data, options);
        res.cookie("Tokenn", token, options).status(200).json({
            success:true,
            token,
            user,
            message:"USer logged in successfully."   
        })
        
        
    } else {
        // password do not match
        return res.status(403).json({
            success:false,
            message:"Password Incorrect.",
        });
    }


    } catch (err) {
        return res.status(500).json({
            success:false,
            message:"cannot loginn",
            error:err.message
        })
    }
}