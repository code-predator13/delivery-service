const jwt = require('jsonwebtoken')
require('dotenv').config()

const {JWT_ACCESS_SECRET} = process.env


const verifyAccessToken = (req, res, next) => {
    try {

        const accessToken = req.headers.authorization.split(" ")[1]

        const {user} = jwt.verify(accessToken, JWT_ACCESS_SECRET)

        res.locals.user = user

        next()
    } catch(error) {
        res.status(403).end()
    }
}

module.exports = verifyAccessToken