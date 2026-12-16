const express = require('express')

const authenticate = require('../middlewares/authMiddleware.js')

const { addNew } = require('../controllers/messageController.js')


const router = express.Router()

router.post("/add-new", authenticate, addNew)

module.exports = router