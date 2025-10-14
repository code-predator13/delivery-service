const serverConfig = require('./utils/server-config')
const express = require('express')
require('dotenv').config()


const { PORT } = process.env

const app = express()

serverConfig(app)


app.listen(PORT, () => {
    console.log(`server start's on port: ${PORT}`)
})