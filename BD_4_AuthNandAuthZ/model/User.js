const mongoose= require("mongoose");

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        trim : true //The trim: true option removes leading and trailing whitespace from a string before saving it to the database
    },
    email : {
        type : String,
        required : true,
        trim : true
    },
    password : {
        type : String,
        required : true
    },
    role : {
        type : String,
        enum : ["Admin", "Student", "Visitor"] //The enum validator ensures that the value assigned to the field is only one from the specified list of allowed values.
    }
});

module.exports = mongoose.model("UserModel",userSchema);