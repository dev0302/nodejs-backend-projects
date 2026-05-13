// Instanteate Routes
const express = require("express");
const { signup, login } = require("../controllers/AuthN");
const { auth, isStudent, isAdmin } = require("../middlewares/AuthZ");
const router = express.Router();

// import

// create routes
router.post("/signup",signup);
router.post("/login", login);

// create protected routes
router.get("/student",auth, isStudent, (req,res)=>{
    res.status(200).json({
        success:true,
        message:"Welcome to the Student route."
    });
});

router.get("/admin",auth, isAdmin, (req,res)=>{
    res.status(200).json({
        success:true,
        message:"Welcome to the Admin route."
    });
});

// export
module.exports = router;

