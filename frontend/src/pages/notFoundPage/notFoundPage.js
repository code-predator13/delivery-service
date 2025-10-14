import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <main className="grid min-h-screen place-items-center bg-background px-6 py-24 sm:py-32 lg:px-8">
            <div className="text-center">

                <p className="text-base font-semibold text-primary">404</p>

                <h1 className="mt-4 text-5xl font-semibold tracking-tight text-foreground sm:text-7xl">
                    Страница не найдена
                </h1>

                <p className="mt-6 text-lg font-medium text-muted-foreground sm:text-xl">
                    К сожалению, запрашиваемая страница не существует.
                </p>

                <div className="mt-10 flex items-center justify-center gap-x-6">

                    <Button onClick={() => navigate('/')}>
                        На главную
                    </Button>

                    <Button variant="ghost" onClick={() => navigate('/login')}>
                        Войти <span aria-hidden="true">→</span>
                    </Button>
                </div>
            </div>
        </main>
    );
}