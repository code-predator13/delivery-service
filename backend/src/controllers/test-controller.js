const errorParser = require('../utils/parse-error')

const { Users } = require('../../db/models/')


const getExampleRequest = async (req, res) => {

    try {
        const checkUsers = await Users.findAll()

        if (!checkUsers) {
            throw Error('404 пользователь не найден')
        }

        res.status(200).json({
            message: "getExampleRequest - is ok!",
            users: checkUsers
        })

    } catch (error) {
        const e = errorParser(error.message)

        res.status(e.status_code).json({ message: e.message })
    }
}


const postExampleRequest = async (req, res) => {

    try {
        console.log(req)
        const id = req.params.id
        const { value } = req.body || {}

        if(!id) {
            throw Error(`400 неправильный запрос в параметрах - id: ${id}`)
        }

        if (!value) {
            throw Error(`400 неправильный запрос в теле - body:  ${value}`)
        }

        res.status(201).json({
            message: "postExampleRequest - is ok!",
            answer: `${ value } was created`
        })

    } catch (error) {
        const e = errorParser(error.message)

        res.status(e.status_code).json({ message: e.message })
    }

}

module.exports = {
    getExampleRequest,
    postExampleRequest
}