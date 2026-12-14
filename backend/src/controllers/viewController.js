const viewModel = require('../models/view.js')

const cloudinary = require('cloudinary').v2
const mongoose = require('mongoose')


async function addNewView(req,res) {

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

async function updateView(req,res) {

    
    let updatedImage;

    try {

        const { caption, place } = req.body;
        const { postId } = req.params;

        const image = req.file;
        const user = req.user;


        if(!mongoose.Types.ObjectId.isValid(postId)) {
            return res.status(400).json({
                success : false,
                message : "Invalid post Id"
            })
        }

        if (
            typeof caption !== "string" || !caption.trim() ||
            typeof place !== "string" || !place.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid caption and place are required"
            });
        }

        const post = await viewModel.findById(postId);

        if(!post) {
            return res.status(404).json({
                success : false,
                message : "Post not found"
            })
        }

        if(String(post.userId) !== String(user._id)) {
            return res.status(403).json({
                success : false,
                message : "Unauthorized updation"
            })
        }

        const updateData = {
            caption : caption.trim(),
            place : place.trim(),
        }

        if(image) {

            updatedImage = await cloudinary.uploader.upload(image.path, {
                resource_type : "image"
            })

            updateData.image = updatedImage.secure_url
        }


        const updatedPost = await viewModel.findOneAndUpdate(
            {
                _id : postId,
                userId : user._id
            },
            {
                $set : updateData
            },
            {
                new: true,
                runValidators : true
            }
        );

        if(!updatedPost) {
            if(updatedImage) {
                await cloudinary.uploader.destroy(updatedImage.public_id);
            }

            return res.status(404).json({
                success : false,
                message : "Post could not be updated"
            })
        }

        return res.status(200).json({
            success : true,
            message : "post updated successfully",
            post: updatedPost
        });

    } catch(err) {

        if(updatedImage) {
            await cloudinary.uploader.destroy(updatedImage.public_id)
            .catch(console.error);
        }

        console.error("Post update error:", err);

        return res.status(500).json({
            success : false,
            message : "Updation failed"
        })
    }
    
}

module.exports = {addNewView , updateView}