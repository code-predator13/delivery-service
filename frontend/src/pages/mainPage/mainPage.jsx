import {$api} from "../../api/api.js";

import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";


export default function MainPage() {
    const [users, setUsers] = useState([])

    const navigate = useNavigate()

    const logoutHandler = () => {
        navigate('/')
    }

    const getUsers = async () => {

        try {
           const data = await $api.get('/test/')
           console.log(data.data.users)
            setUsers(data.data.users)

        } catch(error) {
           console.log("ошибка из getUsers", error)
        }

    }

    return(<>
        <div style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 30,
        }}>
            <h1>ВЫ ПОПАЛИ НА ГЛАВНУЮ СТРАНИЦУ</h1>


            {users.map((user, index) => {
                return (
                    <div key={index}>
                        <p>{user.login}</p>
                        <p>{user.role}</p>
                    </div>
                )
            })}


            <button onClick={logoutHandler}>LOGOUT</button>

            <button onClick={getUsers}>FETCH USERS</button>
        </div>

    </>)
}