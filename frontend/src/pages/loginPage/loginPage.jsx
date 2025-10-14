import {useNavigate} from "react-router-dom";
import {$api} from "../../api/api.js";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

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

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-md mx-4">
                <CardHeader>
                    <CardTitle className="text-2xl text-center">Войти в личный кабинет</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={loginHandler} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="login">Логин</Label>
                            <Input
                                type="text"
                                id="login"
                                name="login"
                                placeholder="Введите логин"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Пароль</Label>
                            <Input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Введите пароль"
                                required
                            />
                        </div>

                        <Button type="submit" className="w-full">
                            Войти
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}