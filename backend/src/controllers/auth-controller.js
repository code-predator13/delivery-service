const { Users } = require('../../db/models/')

const bcrypt = require('bcrypt')
const parseError = require('../utils/parse-error')
const jwtGenerator = require('../utils/jwt-generator')

const cookieConfig = require('../utils/cookie-config')


const registryUser = async (req, res) => {
    try {
        const { login, password, role} = req.body

        if (!(login && password && role)) {
            throw new Error("400 - В запросе пустые данные");
        }

        const saltRounds = 10

        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const [user, isCreated] = await Users.findOrCreate({
            where: {login},
            defaults: {
                login,
                password: hashedPassword,
                role
            }
        })

        if(!isCreated) {
            throw new Error('409 - юзер уже существует')
        }


        const cleanedUser = user.get()

        delete cleanedUser.password
        delete cleanedUser.createdAt
        delete cleanedUser.updatedAt


        const {accessToken, refreshToken} = jwtGenerator({user: cleanedUser})

        res
            .cookie('refreshToken', refreshToken, cookieConfig)
            .status(201)
            .json({user: cleanedUser, accessToken: accessToken})
    } catch(error) {
        const e = parseError(error.message)

        res.status(e.status_code).json({message: e.message})
    }
}


const loginUser = async (req, res) => {

    try {
        const { login, password } = req.body || {}



        if(!(login && password)) {
            throw new Error('400 в запросе пустые поля')
        }

        const user = await Users.findOne({ where: { login } })

        if(!user) {
            throw new Error('403 неправильный логин или пароль')
        }

        const loginResult = await bcrypt.compare(password, user.password)

        if(!loginResult) {
            throw new Error('403 неправильный логин или пароль')
        }

        const cleanedUser = user.get()

        delete cleanedUser.password
        delete cleanedUser.createdAt
        delete cleanedUser.updatedAt

        const { accessToken, refreshToken } = jwtGenerator({user: cleanedUser})

        res
            .cookie('refreshToken', refreshToken, cookieConfig)
            .status(201)
            .json({user: cleanedUser, accessToken: accessToken , refreshToken: refreshToken})

    } catch(error) {
        const e = parseError(error.message)
        res.status(e.status_code).json({message: e.message})
    }
}

const refreshToken = (req, res) => {
    try {
        const {accessToken, refreshToken} = jwtGenerator({user: res.locals.user})

        res
            .cookie('refreshToken', refreshToken, cookieConfig)
            .status(201)
            .json({user: res.locals.user, accessToken: accessToken})

    } catch(error) {
        const e = parseError(error.message)
        res.status(e.status_code).json({message: e.message})
    }
}


module.exports = {
    registryUser,
    loginUser,
    refreshToken
}