import axios from 'axios'


export const $api = axios.create({
    baseURL: "http://localhost:3001/api",
    withCredentials: true
})

let accessToken = '';
let refreshPoint = 'http://localhost:3001/api/auth/refresh'

export const setAccessToken = (newToken) => {
    accessToken = newToken
    localStorage.setItem('token', 'true')
}

$api.interceptors.request.use((config) => {
    if (!config.headers.authorization) {
        config.headers.authorization = "Bearer " + accessToken
    }

    return config
})


$api.interceptors.response.use((response) => {
    // if (response.data.accessToken) {
    //     setAccessToken(response.data.accessToken)
    // }
    return response
}, async (error) => {

    const prevRequest = error.config

    if (error.response.status === 403 && !prevRequest.sent) {
        const response = await axios(
            refreshPoint,
            {withCredentials: true}
        )

        setAccessToken(response.data.accessToken)
        // accessToken = response.data.accessToken;

        prevRequest.sent = true;
        prevRequest.headers.authorization = "Bearer " + accessToken;
        return $api(prevRequest)
    }

    return Promise.reject(error)
})