const errorParser = require('../utils/parse-error')


const testMiddleware = (req, res, next) => {
    try {
        const user = true

        if(!user) {
            throw new Error("401 юзер не авторизован")
        }

        next()
    } catch(error) {
        const parsed = errorParser(error.message)
        res.status(parsed.message).json({ message: parsed.message })
    }
}

module.exports = testMiddleware