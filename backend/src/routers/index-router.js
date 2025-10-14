const indexRouter = require('express').Router()

//ROUTERS
const testRouter = require('./test-router')
const authRouter = require('./auth-router')

//MIDDLEWARES
const testMiddleware = require('../middlewares/test-middleware')



indexRouter.use(testMiddleware)


indexRouter.use('/test', testRouter)
indexRouter.use('/auth', authRouter)


module.exports = indexRouter