const express = require('express')

const { adminLogin } = require('../controllers/adminController.js')

const router = express.Router()



router.post("/login", authAdmin, adminLogin)


module.exports = router