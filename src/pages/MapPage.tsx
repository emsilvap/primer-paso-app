import { MOCK_CENTERS, MOCK_EMERGENCY_RESOURCES } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { MapPin, Phone, Navigation } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function MapPage() {
    return (
        <div className="flex h-[calc(100vh-4rem)] flex-col md:flex-row">
            {/* Sidebar List */}
            <div className="w-full overflow-y-auto border-r bg-white p-4 md:w-1/3 lg:w-1/4">
                <h2 className="mb-4 text-xl font-bold text-slate-900">Mapa de Ayuda</h2>
                <div className="space-y-4">
                    <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
                        <p>🔵 Clínicas Privadas</p>
                        <p>⚪ Grupos AA / NA (Gratuitos)</p>
                        <p>🔴 Hospitales Públicos</p>
                    </div>

                    {MOCK_EMERGENCY_RESOURCES.map((resource) => (
                        <Card key={resource.id} className="cursor-pointer border-l-4 border-l-slate-400 hover:bg-slate-50">
                            <div className="p-4">
                                <div className="flex items-start justify-between">
                                    <h3 className="font-semibold text-slate-900">{resource.name}</h3>
                                    <Badge variant="secondary" className="text-xs">{resource.type}</Badge>
                                </div>
                                <p className="mt-1 text-sm text-slate-500">{resource.address}</p>
                                <div className="mt-3 flex gap-2">
                                    <Button size="sm" variant="outline" className="h-8 w-full">
                                        <Navigation className="mr-2 h-3 w-3" /> Ir
                                    </Button>
                                    {resource.phone && (
                                        <Button size="sm" variant="ghost" className="h-8 w-full">
                                            <Phone className="mr-2 h-3 w-3" /> Llamar
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}

                    {MOCK_CENTERS.slice(0, 3).map((center) => (
                        <Card key={center.id} className="cursor-pointer border-l-4 border-l-primary hover:bg-slate-50">
                            <div className="p-4">
                                <div className="flex items-start justify-between">
                                    <h3 className="font-semibold text-slate-900">{center.name}</h3>
                                    <Badge className="bg-primary text-white text-xs">{center.subscription_tier}</Badge>
                                </div>
                                <p className="mt-1 text-sm text-slate-500">{center.city}</p>
                                <div className="mt-3 flex gap-2">
                                    <Button size="sm" variant="outline" className="h-8 w-full">
                                        <Navigation className="mr-2 h-3 w-3" /> Ir
                                    </Button>
                                    <Button size="sm" variant="ghost" className="h-8 w-full">
                                        <Phone className="mr-2 h-3 w-3" /> Llamar
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Map Visual Placeholder */}
            <div className="relative flex-1 bg-slate-100">
                <div className="absolute inset-0 flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-50 grayscale">
                </div>
                <div className="relative z-10 flex flex-col items-center gap-4 rounded-xl bg-white/90 p-8 text-center backdrop-blur-sm shadow-xl">
                    <MapPin className="h-16 w-16 text-primary animate-bounce" />
                    <h3 className="text-2xl font-bold text-slate-900">Vista de Mapa Interactiva</h3>
                    <p className="max-w-md text-slate-600">
                        Aquí se mostrará el mapa de Google Maps con pines geolocalizados de todos los recursos disponibles cerca de ti.
                    </p>
                    <Button size="lg" className="mt-4">
                        Activar Ubicación
                    </Button>
                </div>
            </div>
        </div>
    );
}
