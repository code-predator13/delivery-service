import {useNavigate} from "react-router-dom";
import {$api} from "../../api/api.js";

export default function LoginPage() {

    const navigate = useNavigate()

    const loginHandler = async (event) => {
        event.preventDefault()

        const {login, password} = event.target

        const data = {
            login: login.value,
            password: password.value
        }

        try {
            const loginData = await $api.post('/auth/login', data)
            console.log(loginData)
            navigate('/main')
        } catch (error) {
            console.log(error)
        }
    }

    return (<>
        <div>
            <h1 style={{textAlign: "center"}}>Войти в личный кабинет</h1>
            <form
                onSubmit={loginHandler}
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 30,
                }}
            >

                <label htmlFor="login">login</label>
                <input type="text" id="login"/>

                <label htmlFor="password">password</label>
                <input type="text" id="password"/>


                <button type="submit">войти</button>
            </form>
        </div>
    </>)
}