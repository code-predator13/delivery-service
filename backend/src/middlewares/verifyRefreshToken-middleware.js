const jwt = require('jsonwebtoken')
require('dotenv').config()

const { JWT_REFRESH_SECRET } = process.env


const verifyRefreshToken = (req, res, next) => {
    try {
        const { refreshToken } = req.cookies

        const { user } = jwt.verify(refreshToken, JWT_REFRESH_SECRET)

        res.locals.user = user

        next()
    } catch(error) {
        res.status(401).end()
    }


}

module.exports = verifyRefreshToken