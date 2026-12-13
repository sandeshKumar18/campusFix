const express = require('express')
const upload = require('../middlewares/upload.js')

const authenticate = require('../middlewares/authMiddleware.js')

const {addNew} = require('../controllers/viewController.js')


const router = express.Router()


router.post("/add-new", authenticate, upload.single("image"), addNew)


module.exports = router