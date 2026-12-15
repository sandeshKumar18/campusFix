const mongoose = require('mongoose')

const viewSchema = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.ObjectId,
        ref : "user",
        required : true
    },

    username : {
        type : String,
        required : true,
    },

    image : {
        secure_url : {
            type : String , 
            required : true
        },
        public_id : {
            type : String, 
            required : true,
        }
    },

    caption : {
        type  : String,
        required : true
    },

    place : {
        type : String,
        required : true
    }

})

const viewModel = mongoose.model("view",viewSchema);

module.exports = viewModel