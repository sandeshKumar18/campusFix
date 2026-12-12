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
            return res.status(409).json({
                message : "User already Exist"
            })
        }

        const hashedPassword = await crypto.createHash("sha256").update(password).digest("hex");

        const newUser = await userModel.create({
            name : name,
            email : email,
            password : hashedPassword
        })


        const token = jwt.sign({
            id : newUser._id,
            email,
            role : newUser.role
        }, process.env.JWT_SECRET, {expiresIn : "1h"});

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 1000
        });

        return res.json({
            message : "User Registered successfully",
            user : {
                name : newUser.name,
                email : newUser.email
            }
        })

    } catch(err) {
        return res.json({
            message : "Registration failed",
            err
        })
    }
}


async function login(req,res) {

    const { email , password }  = req.body;

    if(!email || !password) {
        return res.json({
            message : "Enter email and password"
        })
    }

    try {
        
        const user = await userModel.findOne({ email });

        if(!user) {
            return res.json({
                success : false,
                message : "Login failed, User not found"
            })
        }

        const hashedPassword = crypto.createHash("sha256").update(password).digest("hex");

        if(hashedPassword !== user.password) {
            return res.json({
                success : false,
                message : "Invalid Credentials"
            })
        }

        const token = jwt.sign({
            id : user._id,
            email,
            role : user.role
        },process.env.JWT_SECRET, {expiresIn : "1h"})

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 1000
        });

        return res.json({
            success : true,
            message : "User Logged in successfully"
        })  

    } catch(err) {
        return res.json({
            message : "Login failed",
            error : err
        })
    }
}

module.exports = {register , login}