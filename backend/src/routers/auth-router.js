const authRouter = require('express').Router()

const {
    registryUser,
    loginUser,
    refreshToken
} = require('../controllers/auth-controller')

const verifyRefreshToken = require('../middlewares/verifyRefreshToken-middleware')


authRouter.post('/registry', registryUser)
authRouter.post('/login', loginUser)

authRouter.post('/refresh', verifyRefreshToken, refreshToken)


module.exports = authRouter

