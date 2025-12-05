import { useState } from 'react';
import { MOCK_PROFESSIONALS } from '../data/mockData';
import { Card, CardContent, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Calendar, Star, Clock, Filter, CheckCircle2 } from 'lucide-react';
import type { DisorderType } from '../types';
import { getDisorderLabel } from '../lib/utils';

export function TelehealthPage() {
    const [selectedDisorders, setSelectedDisorders] = useState<DisorderType[]>([]);
    const [priceRange, setPriceRange] = useState<number | null>(null); // null = all, 800 = up to 800, 1500 = up to 1500
    const [showFilters, setShowFilters] = useState(false);

    const toggleDisorder = (d: DisorderType) => {
        setSelectedDisorders(prev =>
            prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]
        );
    };

    const filteredProfessionals = MOCK_PROFESSIONALS.filter(title => {
        // Disorder Filter
        if (selectedDisorders.length > 0) {
            const hasMatch = title.disorders_treated.some(d => selectedDisorders.includes(d));
            if (!hasMatch) return false;
        }
        // Price Filter
        if (priceRange === 800 && title.price > 800) return false;
        if (priceRange === 1200 && title.price > 1200) return false;

        return true;
    });

    const DISORDER_OPTIONS: { label: string; value: DisorderType }[] = [
        { label: 'Alcohol', value: 'alcohol' },
        { label: 'Drogas', value: 'drugs' },
        { label: 'Salud Mental', value: 'mental' },
        { label: 'Conductual', value: 'behavioral' },
        { label: 'Alimenticio', value: 'eating' },
        { label: 'Medicación', value: 'meds' },
    ];

    return (
        <div className="container mx-auto min-h-screen px-4 py-8 pb-24 md:pb-8">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-slate-900">Videoconsulta "Primer Contacto"</h1>
                <p className="mt-2 text-slate-600 max-w-2xl mx-auto">
                    Agenda una sesión de valoración inicial con especialistas certificados.
                    Encuentra el horario que mejor se adapte a ti.
                </p>
                <Button
                    variant="outline"
                    className="mt-4 md:hidden"
                    onClick={() => setShowFilters(!showFilters)}
                >
                    <Filter className="mr-2 h-4 w-4" /> Filtros
                </Button>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters */}
                <div className={`w-full md:w-64 space-y-8 ${showFilters ? 'block' : 'hidden md:block'}`}>
                    <div>
                        <h3 className="font-bold text-slate-900 mb-4">Especialidad</h3>
                        <div className="space-y-2">
                            {DISORDER_OPTIONS.map((opt) => (
                                <div key={opt.value} className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id={opt.value}
                                        className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                                        checked={selectedDisorders.includes(opt.value)}
                                        onChange={() => toggleDisorder(opt.value)}
                                    />
                                    <label htmlFor={opt.value} className="text-sm text-slate-700 cursor-pointer select-none">
                                        {opt.label}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-900 mb-4">Precio Máximo</h3>
                        <div className="space-y-2">
                            <Button
                                variant={priceRange === 800 ? "primary" : "outline"}
                                size="sm"
                                className="w-full justify-start md:justify-center"
                                onClick={() => setPriceRange(priceRange === 800 ? null : 800)}
                            >
                                Hasta $800 MXN
                            </Button>
                            <Button
                                variant={priceRange === 1200 ? "primary" : "outline"}
                                size="sm"
                                className="w-full justify-start md:justify-center"
                                onClick={() => setPriceRange(priceRange === 1200 ? null : 1200)}
                            >
                                Hasta $1,200 MXN
                            </Button>
                        </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-xs text-blue-800">
                            <strong>Nota:</strong> Todos los profesionales han sido verificados y cuentan con cédula profesional vigente.
                        </p>
                    </div>
                </div>

                {/* Results Grid */}
                <div className="flex-1">
                    <div className="mb-4 text-slate-500 text-sm">
                        Mostrando {filteredProfessionals.length} especialistas
                    </div>

                    {filteredProfessionals.length === 0 ? (
                        <div className="text-center py-12 bg-slate-50 rounded-lg">
                            <p className="text-slate-500">No se encontraron especialistas con estos filtros.</p>
                            <Button variant="ghost" className="mt-2" onClick={() => { setSelectedDisorders([]); setPriceRange(null); }}>
                                Limpiar Filtros
                            </Button>
                        </div>
                    ) : (
                        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
                            {filteredProfessionals.map((pro) => (
                                <Card key={pro.id} className="overflow-hidden border-slate-200 shadow-sm transition-shadow hover:shadow-md flex flex-col">
                                    <div className="relative h-24 bg-slate-100">
                                        <div className="absolute -bottom-8 left-6 h-20 w-20 overflow-hidden rounded-full border-4 border-white shadow-sm bg-white">
                                            <img src={pro.image} alt={pro.name} className="h-full w-full object-cover" />
                                        </div>
                                        <div className="absolute top-2 right-2">
                                            <Badge variant="success" className="bg-green-100 text-green-700 hover:bg-green-200 border-none">
                                                <CheckCircle2 className="mr-1 h-3 w-3" /> Verificado
                                            </Badge>
                                        </div>
                                    </div>
                                    <CardContent className="pt-10 flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-lg font-bold text-slate-900 line-clamp-1">{pro.name}</h3>
                                                <p className="text-sm text-slate-500 line-clamp-1">{pro.specialty}</p>
                                            </div>
                                            <div className="flex items-center gap-1 rounded-md bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-700 shrink-0">
                                                <Star className="h-3 w-3 fill-current" />
                                                {pro.rating}
                                            </div>
                                        </div>

                                        <div className="mt-4 space-y-2 text-sm">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 text-slate-600">
                                                    <Clock className="h-4 w-4 text-slate-400" />
                                                    <span>Próximo:</span>
                                                </div>
                                                <span className="font-semibold text-blue-600">{pro.next_available_slot}</span>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <span className="text-slate-600">Sesión 50min</span>
                                                <span className="font-bold text-slate-900">{pro.price_range}</span>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex flex-wrap gap-1">
                                            {pro.disorders_treated.filter(d => d !== 'mental').slice(0, 3).map((d) => (
                                                <Badge key={d} variant="secondary" className="font-normal capitalize text-xs">
                                                    {getDisorderLabel(d)}
                                                </Badge>
                                            ))}
                                            {pro.disorders_treated.filter(d => d !== 'mental').length > 3 && (
                                                <Badge variant="outline" className="text-xs">+{pro.disorders_treated.filter(d => d !== 'mental').length - 3}</Badge>
                                            )}
                                        </div>
                                    </CardContent>
                                    <CardFooter className="border-t bg-slate-50/50 p-4">
                                        <Button className="w-full gap-2 font-semibold">
                                            <Calendar className="h-4 w-4" />
                                            Agendar Cita
                                        </Button>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
