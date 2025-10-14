import { useNavigate} from "react-router-dom";
import {$api} from "../../api/api.js";


export default function RegistrationPage() {

    const navigate = useNavigate()

    const registrationHandler = async (event) => {
        event.preventDefault()

        const { login, password, role } = event.target

        const user = {
            login: login.value,
            password: password.value,
            role: role.value
        }

        console.log(user)
        try {
           const data = await $api.post('/auth/registry', user)
            console.log(data)
           navigate('/main')
        } catch(error) {
           console.log(error)
           console.log(error.response.status)
           console.log(error.response.data.message)
        }

    }


    return (
        <>
            <h1 style={{ textAlign: "center", marginBottom: 30 }}> Регистрация на сайте </h1>
            <form
                onSubmit={registrationHandler}
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 30,
                }}
            >
                <label htmlFor="login">Ваш логин</label>
                <input type="text" id="login" />

                <label htmlFor="password">Ваш пароль</label>
                <input type="text" id="password" />

                <select id="role">
                    <option value="user">Пользователь</option>
                    <option value="trainer">Курьер</option>
                </select>

                <button type="submit">Зарегистрироваться</button>
            </form>
        </>
    );return(<>

    </>)
}