const testRouter = require('express').Router()


const {
    getExampleRequest,
    postExampleRequest
} = require('../controllers/test-controller')


testRouter.get('/', getExampleRequest)

testRouter.post('/:id', postExampleRequest)


module.exports = testRouter