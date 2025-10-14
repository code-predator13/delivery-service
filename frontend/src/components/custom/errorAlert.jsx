import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export default function ErrorAlert({ title = "Ошибка", message = "Что-то пошло не так", onClose }) {

    return (
        <Alert variant="destructive" className="relative">
            {onClose && (
                <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6"
                    onClick={onClose}
                    aria-label="Закрыть"
                >
                    <X className="h-4 w-4" />
                </Button>
            )}

            <AlertTitle>{title}</AlertTitle>
            <AlertDescription>{message}</AlertDescription>
        </Alert>
    )
}