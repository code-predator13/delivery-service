const indexRouter = require('express').Router()

//ROUTERS
const testRouter = require('./test-router')
const authRouter = require('./auth-router')

//MIDDLEWARES
const testMiddleware = require('../middlewares/test-middleware')
const verificationAccess = require('../middlewares/verifyAccessToken-middleware')



indexRouter.use(testMiddleware)

indexRouter.use('/auth', authRouter)

indexRouter.use('/test', verificationAccess, testRouter)


module.exports = indexRouter