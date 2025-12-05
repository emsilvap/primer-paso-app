import { ShieldCheck } from 'lucide-react';
import { Badge } from './Badge';

export function VerifiedBadge() {
    return (
        <div className="group relative inline-block">
            <Badge variant="success" className="cursor-help bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-emerald-200">
                <ShieldCheck className="mr-1 h-3 w-3" /> Verificado
            </Badge>

            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 mb-2 hidden w-64 -translate-x-1/2 rounded-lg bg-slate-900 p-3 text-xs text-white shadow-xl group-hover:block z-50">
                <div className="mb-1 font-bold text-emerald-400">Proceso de Verificación:</div>
                <ul className="list-disc pl-4 space-y-1">
                    <li>Visitamos las instalaciones personalmente.</li>
                    <li>Revisamos sus permisos de COFEPRIS.</li>
                    <li>Entrevistamos a su equipo médico.</li>
                </ul>
                {/* Arrow */}
                <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-slate-900"></div>
            </div>
        </div>
    );
}
