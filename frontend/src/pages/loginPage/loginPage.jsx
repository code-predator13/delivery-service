import {useNavigate} from "react-router-dom";
import {useState} from "react";

import {$api} from "../../api/api.js";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {Card, CardHeader, CardTitle, CardContent, CardFooter} from "@/components/ui/card";
import ErrorAlert from "@/components/custom/errorAlert.jsx";
import {Spinner} from "@/components/ui/spinner.jsx";

export default function LoginPage() {
    const [spinner, runSpinner] = useState(false)

    const [error, setError] = useState(null)

    const navigate = useNavigate()

    const loginHandler = async (event) => {
        event.preventDefault()
        setError(null)

        const { login, password } = event.target

        const data = { login: login.value,  password: password.value }

        try {
            await $api.post('/auth/login', data)
            runSpinner(true)
            setTimeout(() => {
                navigate('/main')
            }, 1500)
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Ошибка входа. Проверьте логин и пароль.'
            setError(errorMessage)
            setTimeout(() => {
                setError(null)
            }, 2500)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background px-4 gap-4">

            {error && (
                <div className="w-full max-w-md animate-in slide-in-from-top duration-300">
                    <ErrorAlert
                        title={error}
                        message={error}
                        onClose={() => {
                            console.log(error.status)
                            setError(null)
                        }}
                    />
                </div>
            )}

            <Card className="w-full max-w-md">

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

                {spinner && (
                    <CardFooter className="flex justify-center">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Spinner/>
                            <span>Входим в аккаунт...</span>
                        </div>
                    </CardFooter>
                )}
            </Card>


        </div>
    )
}