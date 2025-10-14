require('dotenv').config()

const { TIME_LIVE_7DAY } = process.env


const cookieConfig = {
    httpOnly: true,
    maxAge: TIME_LIVE_7DAY
}

module.exports = cookieConfig