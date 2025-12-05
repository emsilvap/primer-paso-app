import { useParams, Link } from 'react-router-dom';
import { MOCK_CENTERS } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { VerifiedBadge } from '../components/ui/VerifiedBadge';
import { MapPin, Phone, MessageCircle, Star, Globe, CheckCircle2, PlayCircle, Map as MapIcon } from 'lucide-react';
import { cn, getDisorderLabel } from '../lib/utils';

export function CenterDetailPage() {
    const { id } = useParams<{ id: string }>();
    const center = MOCK_CENTERS.find((c) => c.id === id);

    if (!center) {
        return <div className="flex h-screen items-center justify-center">Centro no encontrado</div>;
    }

    const isElite = center.subscription_tier === 'elite';
    const isPro = center.subscription_tier === 'pro';
    const isFree = center.subscription_tier === 'free';

    // Upsell Logic: Find 3 Elite/Pro centers in the same city (excluding current)
    const recommendedCenters = isFree
        ? MOCK_CENTERS.filter(
            (c) =>
                c.city === center.city &&
                c.id !== center.id &&
                (c.subscription_tier === 'elite' || c.subscription_tier === 'pro')
        ).slice(0, 3)
        : [];

    return (
        <div className="min-h-screen bg-slate-50 pb-24">
            {/* --- HEADER / HERO SECTION --- */}
            {isElite && (
                <div className="relative h-[50vh] w-full overflow-hidden bg-slate-900">
                    {center.video_url ? (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                            <img src={center.images[0]} className="h-full w-full object-cover opacity-60" alt="Cover" />
                            <PlayCircle className="absolute h-20 w-20 text-white/80" />
                            {/* In a real app, we'd embed a video player here */}
                        </div>
                    ) : (
                        <img src={center.images[0]} alt={center.name} className="h-full w-full object-cover opacity-80" />
                    )}
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
                        <div className="container mx-auto">
                            <Badge className="mb-2 bg-yellow-500 text-white border-none hover:bg-yellow-600">
                                <Star className="mr-1 h-3 w-3 fill-current" /> Centro de Excelencia
                            </Badge>
                            <h1 className="text-4xl font-bold md:text-6xl">{center.name}</h1>
                            <p className="mt-2 text-lg text-slate-200 flex items-center gap-2">
                                <MapPin className="h-5 w-5" /> {center.city}, {center.state}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {isPro && (
                <div className="relative h-64 w-full bg-slate-900">
                    <img src={center.images[0]} alt={center.name} className="h-full w-full object-cover opacity-60" />
                    <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                        <div className="container mx-auto flex items-end gap-4">
                            <div className="h-24 w-24 rounded-lg bg-white p-2 shadow-lg">
                                {/* Logo Placeholder */}
                                <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400 font-bold text-xs text-center">
                                    LOGO
                                </div>
                            </div>
                            <div className="mb-2">
                                <div className="flex items-center gap-2 mb-1">
                                    <h1 className="text-3xl font-bold">{center.name}</h1>
                                    <VerifiedBadge />
                                </div>
                                <p className="text-slate-200 flex items-center gap-2">
                                    <MapPin className="h-4 w-4" /> {center.city}, {center.state}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {isFree && (
                <div className="bg-white border-b py-8">
                    <div className="container mx-auto px-4">
                        <h1 className="text-2xl font-bold text-slate-900">{center.name}</h1>
                        <p className="text-slate-500 flex items-center gap-2 mt-1">
                            <MapPin className="h-4 w-4" /> {center.city}, {center.state}
                        </p>
                    </div>
                </div>
            )}

            {/* --- MAIN CONTENT --- */}
            <div className="container mx-auto mt-8 grid gap-8 px-4 lg:grid-cols-3">
                {/* Left Column: Info */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Description */}
                    <Card className={cn("border-none shadow-sm", isElite && "shadow-xl")}>
                        <CardHeader>
                            <CardTitle>Sobre el Centro</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className={cn("text-slate-600 leading-relaxed", isFree && "line-clamp-4")}>
                                {center.description}
                            </p>
                            {isElite && (
                                <div className="mt-6 grid grid-cols-2 gap-4">
                                    <div className="rounded-lg bg-blue-50 p-4">
                                        <h4 className="font-bold text-blue-900">Enfoque</h4>
                                        <p className="text-sm text-blue-700 capitalize">{center.attributes.model_type}</p>
                                    </div>
                                    <div className="rounded-lg bg-emerald-50 p-4">
                                        <h4 className="font-bold text-emerald-900">Rating</h4>
                                        <div className="flex items-center gap-1 text-emerald-700">
                                            <Star className="h-4 w-4 fill-current" />
                                            <span className="font-bold">{center.rating}</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Gallery */}
                    {(isElite || isPro) && center.images.length > 0 && (
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle>Instalaciones</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
                                    {center.images.slice(0, isPro ? 6 : undefined).map((img, idx) => (
                                        <img
                                            key={idx}
                                            src={img}
                                            alt={`Gallery ${idx}`}
                                            className="aspect-square w-full rounded-lg object-cover transition-transform hover:scale-105 cursor-pointer"
                                        />
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Staff (Elite Only) */}
                    {isElite && center.staff && (
                        <Card className="border-none shadow-xl">
                            <CardHeader>
                                <CardTitle>Nuestro Equipo Médico</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                                    {center.staff.map((member, idx) => (
                                        <div key={idx} className="flex flex-col items-center text-center">
                                            <img src={member.photo} alt={member.name} className="mb-2 h-20 w-20 rounded-full object-cover border-2 border-primary" />
                                            <h4 className="font-bold text-slate-900">{member.name}</h4>
                                            <p className="text-xs text-slate-500">{member.role}</p>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Attributes */}
                    <Card className="border-none shadow-sm">
                        <CardHeader>
                            <CardTitle>Tratamientos y Servicios</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {center.attributes.disorders_treated.filter(d => d !== 'mental').map((d) => (
                                    <Badge key={d} variant="secondary" className="capitalize px-3 py-1">
                                        <CheckCircle2 className="mr-1 h-3 w-3 text-primary" /> {getDisorderLabel(d)}
                                    </Badge>
                                ))}
                                {center.attributes.is_lgbtq_friendly && (
                                    <Badge variant="outline" className="border-purple-200 text-purple-700 bg-purple-50">LGBTQ+ Friendly</Badge>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* UPSELL SECTION (Free Only) */}
                    {isFree && recommendedCenters.length > 0 && (
                        <div className="mt-12 rounded-xl bg-slate-100 p-6 border border-slate-200">
                            <h3 className="mb-4 text-lg font-bold text-slate-900">Otras opciones recomendadas cerca de ti</h3>
                            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                                {recommendedCenters.map((rc) => (
                                    <Link key={rc.id} to={`/center/${rc.id}`} className="block group">
                                        <Card className="h-full overflow-hidden transition-all hover:shadow-md hover:border-primary">
                                            <div className="h-32 bg-slate-200 relative">
                                                {rc.images[0] && <img src={rc.images[0]} className="h-full w-full object-cover" />}
                                                {rc.subscription_tier === 'elite' && (
                                                    <Badge className="absolute top-2 right-2 bg-yellow-500 text-white border-none text-xs">Elite</Badge>
                                                )}
                                            </div>
                                            <CardContent className="p-3">
                                                <h4 className="font-bold text-sm text-slate-900 truncate">{rc.name}</h4>
                                                <p className="text-xs text-slate-500">{rc.city}</p>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Column: Contact & Map */}
                <div className="space-y-6">
                    <Card className={cn("sticky top-24 border-none shadow-sm", isElite && "shadow-xl border-t-4 border-t-yellow-500")}>
                        <CardHeader>
                            <CardTitle>{isElite ? 'Atención Prioritaria' : 'Contacto'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Contact Buttons */}
                            {isElite ? (
                                <>
                                    <Button size="lg" className="w-full bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20">
                                        <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp Directo
                                    </Button>
                                    <Button size="lg" variant="outline" className="w-full border-2">
                                        <Phone className="mr-2 h-5 w-5" /> Llamar Ahora
                                    </Button>
                                    {center.website_url && (
                                        <Button variant="ghost" className="w-full text-blue-600">
                                            <Globe className="mr-2 h-4 w-4" /> Visitar Sitio Web
                                        </Button>
                                    )}
                                </>
                            ) : isPro ? (
                                <>
                                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                                        <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
                                    </Button>
                                    <Button variant="outline" className="w-full">
                                        <Phone className="mr-2 h-4 w-4" /> Llamar
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button className="w-full bg-slate-800 hover:bg-slate-900 text-white">
                                        <MessageCircle className="mr-2 h-4 w-4" /> Enviar Mensaje
                                    </Button>
                                    <p className="text-xs text-center text-slate-400">Este centro responderá cuando esté disponible.</p>
                                </>
                            )}

                            <div className="border-t pt-4 mt-4">
                                <h4 className="font-semibold text-sm mb-2 text-slate-900">Ubicación</h4>
                                <p className="text-sm text-slate-600 mb-4">{center.address}</p>
                                {/* Map Placeholder */}
                                <div className="h-40 w-full rounded-lg bg-slate-200 flex items-center justify-center text-slate-400">
                                    <MapIcon className="h-8 w-8" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Sticky Mobile Button for Elite */}
            {isElite && (
                <div className="fixed bottom-0 left-0 z-50 w-full bg-white p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:hidden">
                    <Button size="lg" className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold shadow-lg">
                        Agendar Cita Prioritaria
                    </Button>
                </div>
            )}
        </div>
    );
}
