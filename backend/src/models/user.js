const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({

    name : {
        type : String,
        required : true
    },

    email : {
        type : String,
        required : true,
        unique : true
    },

    password : {
        type : String,
        required : true,
    },

    role : {
        type : String,
        enum : ["student", "member", "admin"],
        default : "student"
    },

    department : {
        type : String,
        enum : ["B-Tech","MBA"],
        default : "B-Tech"
    }
})


const userModel = mongoose.model("user",userSchema);

module.exports = userModel;