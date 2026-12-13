const userModel = require('../models/user.js')
const jwt = require('jsonwebtoken')
require('dotenv').config()


async function authenticate(req,res,next) {

    try {

        const token = req.cookies?.token

        if(!token) {
            return res.status(401).json({
                success : false,
                message : "Invalid user"
            })
        }

        const decoded = jwt.verify(token,process.env.JWT_SECRET)

        const currentUser = await userModel.findOne({_id : decoded.id})

        if(!currentUser) {
            return res.json({
                success : false,
                message : "Invalid user"
            })
        }
        
        req.user = currentUser

        next()

    } catch(err) {
        return res.status(401).json({
            success : false,
            message : "Unauthorized user"
        })
    }
}

module.exports = authenticate