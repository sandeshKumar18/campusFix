const express = require('express')
const connectDB = require('./config/db.js')

const authRoutes = require('./routes/authRoutes.js')


const app = express()
connectDB()

app.use(express.json())


app.use("/auth", authRoutes)


module.exports = app
