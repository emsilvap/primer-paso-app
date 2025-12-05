import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { VerifiedBadge } from '../components/ui/VerifiedBadge';
import { MOCK_CENTERS } from '../data/mockData';
import { MapPin, Star, Activity, Users, Video, Map } from 'lucide-react';
import { getDisorderLabel } from '../lib/utils';

export function HomePage() {
    const featuredCenters = MOCK_CENTERS.filter(
        (center) => center.subscription_tier === 'elite' || center.subscription_tier === 'pro'
    ).sort((a, b) => {
        const tierOrder = { elite: 0, pro: 1, free: 2 };
        return tierOrder[a.subscription_tier] - tierOrder[b.subscription_tier];
    });

    return (
        <div className="flex flex-col min-h-screen pb-16 md:pb-0">
            {/* Hero Section */}
            <section className="relative bg-slate-900 py-24 text-white">
                <div className="absolute inset-0 overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=2000"
                        alt="Persona contemplando paisaje natural"
                        className="h-full w-full object-cover opacity-40"
                    />
                </div>
                <div className="container relative mx-auto px-4 text-center">

                    <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl">
                        Encuentra ayuda confiable <br className="hidden sm:block" />
                        para recuperar tu vida
                    </h1>
                    <p className="mb-10 text-lg text-slate-300 sm:text-xl max-w-2xl mx-auto">
                        Un ecosistema seguro que te acompaña desde la duda inicial hasta la recuperación.
                        Clínicas, comunidad y especialistas en un solo lugar.
                    </p>
                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Link to="/wizard">
                            <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 shadow-lg shadow-primary/25">
                                Iniciar Asistente de Búsqueda
                            </Button>
                        </Link>
                        <Link to="/assessment">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-6 bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white">
                                <Activity className="mr-2 h-5 w-5" />
                                Autodiagnóstico Gratuito
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Quick Access Grid */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid gap-6 md:grid-cols-3">
                        <Link to="/map" className="group">
                            <Card className="h-full transition-all hover:border-primary hover:shadow-md">
                                <CardHeader>
                                    <div className="mb-2 h-12 w-12 rounded-lg bg-blue-50 p-3 text-blue-600 group-hover:bg-blue-100">
                                        <Map className="h-full w-full" />
                                    </div>
                                    <CardTitle>Mapa de Ayuda</CardTitle>
                                    <CardDescription>Encuentra clínicas, grupos AA y hospitales cercanos.</CardDescription>
                                </CardHeader>
                            </Card>
                        </Link>
                        <Link to="/telehealth" className="group">
                            <Card className="h-full transition-all hover:border-primary hover:shadow-md">
                                <CardHeader>
                                    <div className="mb-2 h-12 w-12 rounded-lg bg-purple-50 p-3 text-purple-600 group-hover:bg-purple-100">
                                        <Video className="h-full w-full" />
                                    </div>
                                    <CardTitle>Videoconsulta</CardTitle>
                                    <CardDescription>Consulta inmediata con psiquiatras y psicólogos.</CardDescription>
                                </CardHeader>
                            </Card>
                        </Link>
                        <Link to="/community" className="group">
                            <Card className="h-full transition-all hover:border-primary hover:shadow-md">
                                <CardHeader>
                                    <div className="mb-2 h-12 w-12 rounded-lg bg-green-50 p-3 text-green-600 group-hover:bg-green-100">
                                        <Users className="h-full w-full" />
                                    </div>
                                    <CardTitle>Comunidad Anónima</CardTitle>
                                    <CardDescription>Comparte tu historia y encuentra apoyo sin juicios.</CardDescription>
                                </CardHeader>
                            </Card>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Centers Section */}
            <section className="py-16 bg-slate-50">
                <div className="container mx-auto px-4">
                    <div className="mb-12 text-center">
                        <h2 className="text-3xl font-bold text-slate-900">Centros Destacados</h2>
                        <p className="mt-4 text-slate-600">
                            Clínicas verificadas con los más altos estándares de calidad y atención.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {featuredCenters.map((center) => (
                            <Card key={center.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="aspect-video w-full overflow-hidden bg-slate-200 relative">
                                    {center.images[0] ? (
                                        <img
                                            src={center.images[0]}
                                            alt={center.name}
                                            className="h-full w-full object-cover transition-transform hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-slate-400">
                                            Sin imagen
                                        </div>
                                    )}
                                    {center.subscription_tier === 'elite' && (
                                        <div className="absolute top-2 right-2">
                                            <Badge variant="default" className="bg-yellow-500 hover:bg-yellow-600 text-white border-none">
                                                <Star className="mr-1 h-3 w-3 fill-current" /> Elite
                                            </Badge>
                                        </div>
                                    )}
                                </div>
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <CardTitle className="text-xl mb-2">{center.name}</CardTitle>
                                            <CardDescription className="flex items-center gap-1">
                                                <MapPin className="h-3 w-3" /> {center.city}, {center.state}
                                            </CardDescription>
                                        </div>
                                        {center.verification_status && (
                                            <VerifiedBadge />
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-slate-600 line-clamp-3">{center.description}</p>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {center.attributes.disorders_treated
                                            .filter(d => d !== 'mental')
                                            .slice(0, 3)
                                            .map((disorder) => (
                                                <Badge key={disorder} variant="secondary" className="capitalize">
                                                    {getDisorderLabel(disorder)}
                                                </Badge>
                                            ))}
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Link to={`/center/${center.id}`} className="w-full">
                                        <Button variant="outline" className="w-full">
                                            Ver Detalles
                                        </Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
