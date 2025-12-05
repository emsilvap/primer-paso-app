import { HeartPulse } from 'lucide-react';

export function Footer() {
    return (
        <footer className="border-t bg-slate-50">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                    <div className="flex items-center gap-2">
                        <HeartPulse className="h-6 w-6 text-primary" />
                        <span className="font-semibold text-slate-900">PrimerPaso.com.mx</span>
                    </div>
                    <p className="text-center text-sm text-slate-500 md:text-left">
                        © {new Date().getFullYear()} PrimerPaso. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}
