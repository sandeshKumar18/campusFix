const messageModel = require('../models/message.js')
const mongoose = require('mongoose')

async function addNewMessage(req,res) {

    try {

        const { caption } = req.body;
        const user = req.user

        if(typeof caption !== 'string' || !caption?.trim()) {
            return res.status(400).json({
                success : false,
                message : "Please provide a message"
            })
        }

        const message = await messageModel.create({
            userId : user._id,
            caption : caption.trim(),
        });

        return res.status(201).json({
            success : true,
            message : "Message created succesfully"
        })

    } catch(err) {

        return res.status(500).json({
            success : false,
            message : "Message creation failed"
        })
    }
}

async function updateMessage(req,res) {

    try {

        const { caption } = req.body;
        const { messageId } = req.params
        const user = req.user;

        if(typeof caption !== 'string' || !caption.trim()) {
            return res.status(400).json({
                success : false,
                message : "Caption not provided"
            })
        }

        if(!mongoose.Types.ObjectId.isValid(messageId)) {
            return res.status(400).json({
                success : false,
                message : "Invalid message ID"
            })
        }

        const message = await messageModel.findOneAndUpdate({
            _id : messageId,
            userId : user._id
        }, {
            $set : {caption : caption.trim()}
        }, {
            new : true,
            runValidators : true
        });

        if(!message) {
            return res.status(404).json({
                success : false,
                message : "No such message Exist or Invalid request"
            })
        }

        return res.status(200).json({
            success : true,
            message : "Message updates successfully"
        });


    } catch(err) {

        console.error("Update message error:", err);

        return res.status(500).json({
            success : false,
            message : "message updation failed",
        })
    }
}

async function deleteMessage(req,res) {

    try {
        const { messageId } = req.params
        const user = req.user


        if(!mongoose.Types.ObjectId.isValid(messageId)) {
            return res.status(400).json({
                success : false,
                message : "Invalid message ID"
            })
        }
        const message = await messageModel.findOneAndDelete({
            _id : messageId,
            userId : user._id
        });


        if(!message) {
            return res.status(400).json({
                success : false,
                message : "Invalid Request, No such message exist"
            })
        }

        return res.status(200).json({
            success : true,
            message : "Message Deleted Successfully"
        })
    } catch(err) {
        return res.status(500).json({
            success : false,
            message : "Message Deletion failed"
        })
    }
}

module.exports = { addNewMessage, updateMessage, deleteMessage }