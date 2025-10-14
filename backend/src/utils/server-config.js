const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const indexRouter = require('../routers/index-router')

const serverConfig = (app) => {
    app.use(express.json())
    app.use(express.urlencoded({extended: true}))
    app.use(cookieParser())

    app.use(cors({
        origin: ['http://localhost:3000'],
        credentials: true
    }))

    //MAIN ROUTER НЕ ДОБАВЛЯТЬ ЗДЕСЬ НОВЫХ
    app.use('/api', indexRouter)
}

module.exports = serverConfig