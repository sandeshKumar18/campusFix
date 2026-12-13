const mongoose = require('mongoose')

const messageSchema = new mongoose.Schema({

    userId : {
        type : mongoose.Types.ObjectId,
        ref : "user",
        required : true
    },

    caption : {
        type : String,
        required : true
    },

});

const messageModel = mongoose.model("message",messageSchema)

module.exports = messageModel