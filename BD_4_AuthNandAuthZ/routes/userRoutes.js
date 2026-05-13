const express = require("express");
const { signup, login } = require("../controller/Auth");
const { isStudent, isAdmin, auth } = require("../middlewares/Authz");
const router = express.Router();

router.post("/login", login);
router.post("/signup", signup);

// Protected user routes

router.get("/student",auth, isStudent, (req,res)=>{
    res.json({
        success:true,
        message:"Welcome to the protected route of Students."
    });
});


router.get("/admin",auth, isAdmin, (req,res)=>{
    res.json({
        success:true,
        message:"Welcome to the protected route of Admins."
    });
});

module.exports = router;