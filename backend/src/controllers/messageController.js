const messageModel = require('../models/message.js')


async function addNew(req,res) {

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


module.exports = { addNew }