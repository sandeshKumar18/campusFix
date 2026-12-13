const viewModel = require('../models/view.js')

const cloudinary = require('cloudinary').v2



async function addNew(req,res) {

    const { caption , place } = req.body;
    const  image  = req.file;

    const user = req.user

    if(!user || !caption?.trim() || !place?.trim() || !image) {
        return res.json({
            success : false,
            message : "userId, caption, image and place are required"
        })
    }


    try {
        
        const imageUpload = await cloudinary.uploader.upload(image.path, {
          resource_type: "image",
        });

        const newView = await viewModel.create({
            userId : user._id,
            username : user.name,
            image : imageUpload.secure_url,
            caption,
            place
        })

        return res.status(201).json({
            success : true,
            message : "Post created successfully"
        })


    } catch(err) {
        return res.status(500).json({
            success : false,
            message : "Post creation failed"
        })
    }
}

module.exports = {addNew}