import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Phone, HeartPulse } from 'lucide-react';

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link to="/" className="flex items-center gap-2">
                    <HeartPulse className="h-8 w-8 text-primary" />
                    <span className="text-xl font-bold text-slate-900">PrimerPaso</span>
                </Link>
                <div className="flex items-center gap-4">
                    <Link to="/wizard">
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md">
                            Iniciar Búsqueda
                        </Button>
                    </Link>
                    <Button variant="danger" size="sm" className="hidden sm:flex" onClick={() => window.open('tel:911')}>
                        <Phone className="mr-2 h-4 w-4" />
                        Emergencia 911
                    </Button>
                </div>
            </div>
        </header>
    );
}
