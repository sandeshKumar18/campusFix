const mongoose = require('mongoose')
require('dotenv').config()

const MONGODB_URI = process.env.MONGODB_URI

async function connectDB() {
    await mongoose.connect(MONGODB_URI)
    .then( () => console.log("mongoDB connected succesfully"))
    .catch( (error) => console.log("Failed to connect with database",error))
}

module.exports = connectDB