import { useLocation, Link } from 'react-router-dom';
import { MOCK_CENTERS } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { Card, CardTitle, CardDescription } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { MapPin, Star, ShieldCheck, Phone, ArrowLeft } from 'lucide-react';
import type { DisorderType } from '../types';
import { getDisorderLabel } from '../lib/utils';

interface SearchCriteria {
    userType: 'self' | 'family' | null;
    gender: 'male' | 'female' | 'non-binary' | null;
    age: number | '';
    disorder: DisorderType | null;
    location: string | null;
}

export function ResultsPage() {
    const location = useLocation();
    const searchCriteria = location.state?.searchCriteria as SearchCriteria | undefined;

    if (!searchCriteria) {
        return (
            <div className="container mx-auto flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4">
                <h2 className="text-2xl font-bold">No hay criterios de búsqueda</h2>
                <Link to="/wizard">
                    <Button>Ir al Asistente</Button>
                </Link>
            </div>
        );
    }

    const filteredCenters = MOCK_CENTERS.filter((center) => {
        // 1. Location Filter
        if (searchCriteria.location && center.city !== searchCriteria.location) {
            return false;
        }

        // 2. Gender Filter
        if (searchCriteria.gender === 'male' && !center.attributes.accepts_men) return false;
        if (searchCriteria.gender === 'female' && !center.attributes.accepts_women) return false;
        if (searchCriteria.gender === 'non-binary' && !center.attributes.accepts_non_binary) return false;

        // 3. Age Filter (Minors)
        const age = Number(searchCriteria.age);
        if (age > 0 && age < 18 && !center.attributes.serves_minors) {
            return false;
        }

        // 4. Disorder Filter
        if (searchCriteria.disorder && !center.attributes.disorders_treated.includes(searchCriteria.disorder)) {
            return false;
        }

        return true;
    }).sort((a, b) => {
        const tierOrder = { elite: 0, pro: 1, free: 2 };
        return tierOrder[a.subscription_tier] - tierOrder[b.subscription_tier];
    });

    return (
        <div className="container mx-auto min-h-screen px-4 py-8">
            <div className="mb-8">
                <Link to="/wizard">
                    <Button variant="ghost" className="mb-4 gap-2 pl-0 hover:bg-transparent hover:text-primary">
                        <ArrowLeft className="h-4 w-4" />
                        Volver al Asistente
                    </Button>
                </Link>
                <h1 className="text-3xl font-bold text-slate-900">Resultados de tu búsqueda</h1>
                <p className="text-slate-600">
                    Encontramos {filteredCenters.length} opciones que coinciden con tus necesidades en {searchCriteria.location}.
                </p>
            </div>

            <div className="grid gap-6">
                {filteredCenters.map((center) => (
                    <Card key={center.id} className="overflow-hidden transition-shadow hover:shadow-md">
                        <div className="flex flex-col md:flex-row">
                            {/* Image Section */}
                            <div className="relative h-48 w-full md:h-auto md:w-1/3 lg:w-1/4">
                                {center.images[0] ? (
                                    <img
                                        src={center.images[0]}
                                        alt={center.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-slate-200 text-slate-400">
                                        Sin imagen
                                    </div>
                                )}
                                {center.subscription_tier === 'elite' && (
                                    <div className="absolute top-2 right-2 md:left-2 md:right-auto">
                                        <Badge variant="default" className="bg-yellow-500 text-white border-none">
                                            <Star className="mr-1 h-3 w-3 fill-current" /> Elite
                                        </Badge>
                                    </div>
                                )}
                            </div>

                            {/* Content Section */}
                            <div className="flex flex-1 flex-col justify-between p-6">
                                <div>
                                    <div className="mb-2 flex items-start justify-between">
                                        <div>
                                            <CardTitle className="text-xl font-bold text-slate-900">{center.name}</CardTitle>
                                            <CardDescription className="flex items-center gap-1 text-slate-500">
                                                <MapPin className="h-3 w-3" /> {center.address}, {center.city}
                                            </CardDescription>
                                        </div>
                                        {center.verification_status && (
                                            <Badge variant="success" className="bg-emerald-100 text-emerald-700 border-emerald-200 shrink-0">
                                                <ShieldCheck className="mr-1 h-3 w-3" /> Verificado
                                            </Badge>
                                        )}
                                    </div>

                                    <p className="mb-4 text-sm text-slate-600 line-clamp-2">{center.description}</p>

                                    <div className="flex flex-wrap gap-2">
                                        {center.attributes.disorders_treated.filter(d => d !== 'mental').map((disorder) => (
                                            <Badge key={disorder} variant="secondary" className="capitalize">
                                                {getDisorderLabel(disorder)}
                                            </Badge>
                                        ))}
                                        <Badge variant="outline" className="capitalize">{center.attributes.model_type}</Badge>
                                    </div>
                                </div>

                                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                                    <Link to={`/center/${center.id}`} className="flex-1">
                                        <Button className="w-full">Ver Detalles</Button>
                                    </Link>
                                    {center.subscription_tier === 'elite' && center.whatsapp && (
                                        <Button variant="success" className="flex-1 bg-green-500 hover:bg-green-600" onClick={() => window.open(`https://wa.me/${center.whatsapp}`, '_blank')}>
                                            <Phone className="mr-2 h-4 w-4" /> WhatsApp
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}

                {filteredCenters.length === 0 && (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                        <h3 className="text-xl font-semibold text-slate-900">No se encontraron resultados</h3>
                        <p className="mt-2 text-slate-500">Intenta ajustar tus filtros de búsqueda.</p>
                        <Link to="/wizard" className="mt-4">
                            <Button variant="outline">Modificar Búsqueda</Button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
