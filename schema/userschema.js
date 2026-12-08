const mongoose = require('mongoose');

let userschema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is Required"],
        minlength:[2,"Atleast 2 char needed for name"]
    },
    email:{
        type:String,
        required:[true,"Email is Required"],
        unique:[true,"Email Already Registered"]
    },
    password:{
        type:String,
        required:[true,"Password is Required"],
        minlength:[8,"Atleast 8 char needed for password"]
    },
    phone:{
        type:String,
        required:[true,"Phone Number is Required"]
    },
    role:{
        type:String,
        required:[true,"Role Field is Required"],
        enum:["user","admin"]
    }
},{timestamps:true});

let userModel = mongoose.model("Users", userschema);

module.exports = userModel;