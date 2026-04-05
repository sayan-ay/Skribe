

const mongoose = require("mongoose");

const userSchema=mongoose.Schema(
    {
        Name:{
            type:String,
            required:true
        },
        Email:{
            type:String,
            required:true,
            unique:true
        },
        Password:{
            type:String,
            required:true,
        },
        ProfilePic:{
            type:String,
            default:"https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_incoming&w=740&q=80"
        }

    },
    {timestamps : true}
);


const User=mongoose.models.User || mongoose.model('User',userSchema);

module.exports = User;