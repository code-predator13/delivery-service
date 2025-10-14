const errorParser = (errorMessage) => {
    const splited = errorMessage.split(" ")

    const statusCode = parseInt(splited[0])
    const message = splited.slice(1).join(" ")

    return {
        status_code: isNaN(statusCode) ? 500 : statusCode,
        message: message || 'Internal Server Error'
    }

}

module.exports = errorParser