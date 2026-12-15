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
            image : {
                secure_url : imageUpload.secure_url,
                public_id : imageUpload.public_id
            },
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

            updateData.image = {
                secure_url : updatedImage.secure_url,
                public_id : updatedImage.public_id
            }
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

async function deleteView(req,res) {

    try {

        const { postId } = req.params;
        const user = req.user;

        

        if(!mongoose.Types.ObjectId.isValid(postId)) {
            return res.json({
                success : false,
                message : "Invalid PostId "
            })
        }

        const deletedPost = await viewModel.findOneAndDelete({_id : postId , userId : user._id});

        if(!deletedPost) {
            return res.status(404).json({
                success : false,
                message : "Post not exist or Unauthorized"
            })
        }

        const imageDeletion = true;
        if(deletedPost.image?.public_id) {

            try {
                await cloudinary.uploader.destroy(deletedPost.image.public_id
                    , 
                    { resource_type : "image" }
                );
            } catch(err) {
                imageDeletion = false;
                console.log("Cloudinary deletion failed", err)
            }
        }

        

        return res.status(200).json({
            success : true,
            message : imageDeletion ? 
                "Post deleted successfully" :
                "Post deleted but cloudinary deletion failed, no problem"
        });

    } catch(err) {
        return res.status(500).json({
            success : false,
            message : "Post deletion failed"
        })
    }
}

module.exports = {addNewView , updateView, deleteView}