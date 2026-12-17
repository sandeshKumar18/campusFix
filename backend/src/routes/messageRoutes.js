const express = require('express')

const authenticate = require('../middlewares/authMiddleware.js')

const { addNewMessage, updateMessage, deleteMessage } = require('../controllers/messageController.js')


const router = express.Router()

router.post("/add-new", authenticate, addNewMessage)
router.post("/update/:messageId", authenticate, updateMessage)
router.delete("/delete/:messageId", authenticate, deleteMessage)


module.exports = router