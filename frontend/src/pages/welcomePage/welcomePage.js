import { useNavigate} from "react-router-dom";

export default function WelcomePage() {

    const navigate = useNavigate()

    const registrationNavigate = () => {
        navigate('/registration')
    }

    const loginNavigate = () => {
        navigate('/login')
    }


    return(<>
        <div style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 30,
        }}>
            <h1>WELCOME</h1>

            <button onClick={registrationNavigate}>ЗАРЕГИСТРИРОВАТЬСЯ</button>

            <button onClick={loginNavigate}>ВОЙТИ</button>
        </div>
    </>)


}