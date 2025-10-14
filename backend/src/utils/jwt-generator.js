const jwt = require('jsonwebtoken')
require('dotenv').config()


const {
    JWT_ACCESS_SECRET,
    JWT_REFRESH_SECRET,
    TIME_LIVE_5SEC,
    TIME_LIVE_7DAY
} = process.env


const gwtGenerator = (payload) => {
    return {
        accessToken: jwt.sign(
            payload,
            JWT_ACCESS_SECRET,
            { expiresIn: TIME_LIVE_5SEC }
        ),
        refreshToken: jwt.sign(
            payload, JWT_REFRESH_SECRET,
            { expiresIn: TIME_LIVE_7DAY }
        )
    }
}


module.exports = gwtGenerator