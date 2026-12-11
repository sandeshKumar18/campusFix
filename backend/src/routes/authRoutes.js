const express = require('express')
const authController = require('../controllers/authController.js')

const router = express()


router.post("/register",authController.register)


module.exports = router