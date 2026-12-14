const express = require('express')
const upload = require('../middlewares/upload.js')

const authenticate = require('../middlewares/authMiddleware.js')

const {addNewView, updateView} = require('../controllers/viewController.js')


const router = express.Router()


router.post("/add-new", authenticate, upload.single("image"), addNewView)
router.post("/update/:postId", authenticate, upload.single("image"), updateView)


module.exports = router