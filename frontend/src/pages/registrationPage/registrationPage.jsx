import {useNavigate} from "react-router-dom";
import {useState} from "react";

import {$api} from "../../api/api.js";


import {Label} from "@radix-ui/react-label";
import {Input} from "../../components/ui/input.jsx";
import {Button} from "../../components/ui/button.jsx";
import {Spinner} from "@/components/ui/spinner.jsx";

import {Card, CardHeader, CardTitle, CardFooter, CardContent} from "../../components/ui/card.jsx";
import ErrorAlert from "@/components/custom/errorAlert.jsx";


export default function RegistrationPage() {

    const [spinner, runSpinner] = useState(false)
    const [error, setError] = useState(null)

    const navigate = useNavigate()

    const registrationHandler = async (event) => {
        event.preventDefault()
        setError(null)

        const {login, password, role} = event.target

        const user = {
            login: login.value,
            password: password.value,
            role: role.value
        }
        try {
            await $api.post('/auth/registry', user)
            runSpinner(true)
            setTimeout(() => {
                navigate('/main')
            }, 1500)
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Ошибка регистрации. Попробуйте снова.'
            setError(errorMessage)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background px-4 gap-4">

            {/* Alert НАД карточкой */}
            {error && (
                <div className="w-full max-w-md animate-in slide-in-from-top duration-300">
                    <ErrorAlert
                        title="Ошибка регистрации"
                        message={error}
                        onClose={() => setError(null)}
                    />
                </div>
            )}

            <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle className='text-2xl text-center'>
                            Зарегистрироваться
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={registrationHandler} className='space-y-4'>
                            <div className='space-y-2'>
                                <Label htmlFor='login'>Логин</Label>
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

                            <div className="space-y-2">
                                <Label htmlFor="role">Роль</Label>
                                <select
                                    id="role"
                                    name="role"
                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                >
                                    <option value="user">Пользователь</option>
                                    <option value="trainer">Курьер</option>
                                </select>
                            </div>

                            <Button type="submit" className="w-full">
                                Зарегистрироваться
                            </Button>
                        </form>
                    </CardContent>

                    {spinner && (
                        <CardFooter className="flex justify-center">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Spinner/>
                                <span>Создаём профиль...</span>
                            </div>
                        </CardFooter>
                    )}

                </Card>
        </div>
    );
}