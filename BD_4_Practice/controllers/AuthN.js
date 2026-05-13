require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Authentication
mongoose

// imports

// define handlers
exports.signup = async(req,res) => {
    try {
        // fetch data
        const {name, email, password, role} = req.body;
        // first check that if user exists already or not.
        const userExists = await User.findOne({email});

        // if exists
        if (userExists) {
            
            return res.status(400).json({
                success:false,
                message:"User already exists."
            });
        }

        // otherwise
        // first hashpassword, then save to the Database
        let hashPassword;
        try {
            hashPassword = await bcrypt.hash(password, 10);

        } catch (err) {
            return res.status(401).json({
                success:false,
                message:"Password Cannot be Hashed.",
                error:err.message
            });
        };

        // now put it in DataBase
        const response = await User.create({name, email, password:hashPassword, role});
        return res.status(200).json({
                success:true,
                message:"User Signup Created Successfully.."
        });


    } catch (err) {
        return res.status(400).json({
                success:false,
                message:"Error while creating signup.",
                error:err.message
            });
    };

};


exports.login = async(req,res) => {
    try {
        // fetch data
        const {email, password} = req.body;

        //  check validation
        if (!email || !password) {
            return res.status(401).json({
                success:false,
                message:"Email or Password Cannot be empty."
            });
        };

        // both email and password is coming
        // now check whether they exists
        // this user will contain all data fetched form database of that document.
        let user = await User.findOne({email});

        // if not exists -> return
        if (!user) {
            return res.status(400).json({
                success:false,
                message:"User not exists."
            });
        };

        // but if exists, verify the password.
        if (await bcrypt.compare(password, user.password)){
            // password is correct
            // create token and cookie

            // Payload
            const payload = {
                email:user.email,
                password:user.password,
                role:user.role
            }

            // creating token
            const token = jwt.sign(payload, process.env.JWT_SECRET, {
                expiresIn : "12h"});
            
            // now to include this token in the user body
            user = user.toObject();
            user.token = token;
            user.password = undefined;

            // sending response as cookies

            const options = {
                expires : new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                httpOnly:true
            };
            console.log(user);
            

            return res.cookie("Tokenn",token,options).status(400).json({
                success:true,
                message:"User login successfully and token and cookie created.",
                token,
                user
            });

        } else {
            // password is incorrect
            return res.status(400).json({
                success:false,
                message:"Password Incorrect."
            });
        };

        


    } catch (err) {
        return res.status(400).json({
                success:false,
                message:"Error while login.",
                error:err.message
            });
    };

};
