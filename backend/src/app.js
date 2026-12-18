const express = require('express')
const cookieParser = require('cookie-parser')
const multer = require('multer')
const cors = require('cors')

const connectDB = require('./config/db.js')
const connectCloudinary = require('./config/cloudinary.js')

const authRoutes = require('./routes/authRoutes.js')
const viewRoutes = require('./routes/viewRoutes.js')
const messageRoutes = require('./routes/messageRoutes.js')
const adminRoutes = require('./routes/adminRoutes.js')


const app = express()
connectDB()
connectCloudinary()

app.use(express.json())
app.use(cookieParser())

app.use(cors())

app.use("/auth", authRoutes)
app.use("/view", viewRoutes)
app.use("/message", messageRoutes)
app.use("/admin", adminRoutes)


module.exports = app
