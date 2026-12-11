const userModel = require('../models/user.js')
const jwt = require('jsonwebtoken')
const crypto = require('crypto')

async function register(req,res) {

    try {

    
        const { name , email , password } = req.body;

        if( !name || !email || !password ) {
            return res.json({
                message : "You missed some details",
            })
        }

        const isAlreadyExist = await userModel.findOne({ email })

        if(isAlreadyExist) {
            return res.json({
                message : "User already Exist"
            })
        }

        const hashedPassword = await crypto.createHash("sha256").update(password).digest("hex");

        const newUser = await userModel.create({
            name : name,
            email : email,
            password : hashedPassword
        })


        const token = await jwt.sign({
            id : newUser._id,
            email,
            role : newUser.role
        }, process.env.JWT_SECRET);

        res.cookie("token",token)

        return res.json({
            message : "User Registered successfully",
            user : newUser
        })

    } catch(err) {
        return res.json({
            message : "Registration failed",
            err
        })
    }
}


module.exports = {register}