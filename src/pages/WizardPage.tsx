import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardFooter, CardHeader } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { MOCK_CENTERS } from '../data/mockData';
import { ArrowRight, ArrowLeft, User, Users, Baby, MapPin, Beer, Pill, Smartphone, Utensils, HeartCrack, Syringe } from 'lucide-react';
import { cn } from '../lib/utils';
import type { DisorderType } from '../types';

type Step = 1 | 2 | 3 | 4 | 5;

interface WizardState {
    userType: 'self' | 'family' | null;
    gender: 'male' | 'female' | 'non-binary' | null;
    age: number | '';
    disorder: DisorderType | null;
    location: string | null;
}

export function WizardPage() {
    const navigate = useNavigate();
    const [step, setStep] = useState<Step>(1);
    const [formData, setFormData] = useState<WizardState>({
        userType: null,
        gender: null,
        age: '',
        disorder: null,
        location: null,
    });

    const cities = Array.from(new Set(MOCK_CENTERS.map((c) => c.city))).sort();

    const handleNext = () => {
        if (step < 5) {
            setStep((prev) => (prev + 1) as Step);
        } else {
            navigate('/results', { state: { searchCriteria: formData } });
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep((prev) => (prev - 1) as Step);
        } else {
            navigate('/');
        }
    };

    const updateField = (field: keyof WizardState, value: any) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const isStepValid = () => {
        switch (step) {
            case 1: return !!formData.userType;
            case 2: return !!formData.gender;
            case 3: return formData.age !== '' && Number(formData.age) > 0;
            case 4: return !!formData.disorder;
            case 5: return !!formData.location;
            default: return false;
        }
    };

    const friendlyCategories = [
        { id: 'alcohol', label: 'Alcohol', desc: 'Cerveza, Licor, Vino', icon: Beer, color: 'text-amber-500', bg: 'bg-amber-50' },
        { id: 'drugs', label: 'Drogas y Sustancias', desc: 'Cocaína, Cristal, Marihuana', icon: Syringe, color: 'text-slate-700', bg: 'bg-slate-100' },
        { id: 'meds', label: 'Medicamentos', desc: 'Pastillas, Jarabes, Opioides', icon: Pill, color: 'text-blue-500', bg: 'bg-blue-50' },
        { id: 'behavioral', label: 'Juego y Tecnología', desc: 'Apuestas, Videojuegos, Celular', icon: Smartphone, color: 'text-purple-500', bg: 'bg-purple-50' },
        { id: 'eating', label: 'Comida y Peso', desc: 'Atracones, Anorexia, Bulimia', icon: Utensils, color: 'text-orange-500', bg: 'bg-orange-50' },
        { id: 'mental', label: 'Emociones Fuertes', desc: 'Depresión, Ansiedad, Crisis', icon: HeartCrack, color: 'text-rose-500', bg: 'bg-rose-50' },
    ];

    return (
        <div className="container mx-auto flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-8 pb-24 md:pb-8">
            <Card className="w-full max-w-2xl shadow-xl border-slate-100">
                <CardHeader>
                    <div className="mb-4 flex items-center justify-between text-sm text-slate-500">
                        <span className="font-medium">Paso {step} de 5</span>
                        <span>{Math.round((step / 5) * 100)}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                            className="h-full bg-primary transition-all duration-500 ease-out"
                            style={{ width: `${(step / 5) * 100}%` }}
                        />
                    </div>
                </CardHeader>
                <CardContent className="py-6">
                    {step === 1 && (
                        <div className="space-y-8">
                            <div className="text-center">
                                <h2 className="text-3xl font-bold text-slate-900">¿Para quién es la ayuda?</h2>
                                <p className="mt-2 text-lg text-slate-600">Queremos entender mejor tu situación para guiarte.</p>
                            </div>
                            <div className="grid gap-6 sm:grid-cols-2">
                                <button
                                    onClick={() => updateField('userType', 'self')}
                                    className={cn(
                                        "group flex flex-col items-center justify-center gap-4 rounded-2xl border-2 p-8 transition-all hover:border-primary hover:bg-primary/5",
                                        formData.userType === 'self' ? "border-primary bg-primary/5 ring-2 ring-primary ring-offset-2" : "border-slate-100 bg-white shadow-sm"
                                    )}
                                >
                                    <div className="rounded-full bg-blue-100 p-4 transition-colors group-hover:bg-blue-200">
                                        <User className="h-10 w-10 text-primary" />
                                    </div>
                                    <span className="text-xl font-semibold text-slate-900">Para mí</span>
                                </button>
                                <button
                                    onClick={() => updateField('userType', 'family')}
                                    className={cn(
                                        "group flex flex-col items-center justify-center gap-4 rounded-2xl border-2 p-8 transition-all hover:border-primary hover:bg-primary/5",
                                        formData.userType === 'family' ? "border-primary bg-primary/5 ring-2 ring-primary ring-offset-2" : "border-slate-100 bg-white shadow-sm"
                                    )}
                                >
                                    <div className="rounded-full bg-green-100 p-4 transition-colors group-hover:bg-green-200">
                                        <Users className="h-10 w-10 text-green-600" />
                                    </div>
                                    <span className="text-xl font-semibold text-slate-900">Para un familiar</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-8">
                            <div className="text-center">
                                <h2 className="text-3xl font-bold text-slate-900">Género del Paciente</h2>
                                <p className="mt-2 text-lg text-slate-600">Esto nos ayuda a encontrar espacios seguros y adecuados.</p>
                            </div>
                            <div className="grid gap-4">
                                {['male', 'female', 'non-binary'].map((g) => (
                                    <button
                                        key={g}
                                        onClick={() => updateField('gender', g)}
                                        className={cn(
                                            "flex items-center justify-between rounded-xl border-2 p-6 transition-all hover:border-primary hover:bg-slate-50",
                                            formData.gender === g ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-slate-100 bg-white shadow-sm"
                                        )}
                                    >
                                        <span className="text-lg font-medium capitalize text-slate-900">
                                            {g === 'male' ? 'Hombre' : g === 'female' ? 'Mujer' : 'No binario'}
                                        </span>
                                        {formData.gender === g && <div className="h-4 w-4 rounded-full bg-primary" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-8">
                            <div className="text-center">
                                <h2 className="text-3xl font-bold text-slate-900">Edad del Paciente</h2>
                                <p className="mt-2 text-lg text-slate-600">Para filtrar centros que acepten menores o adultos mayores.</p>
                            </div>
                            <div className="flex flex-col items-center justify-center py-8">
                                <div className="relative w-full max-w-xs">
                                    <Input
                                        type="number"
                                        placeholder="Ej. 25"
                                        value={formData.age}
                                        onChange={(e) => updateField('age', e.target.value)}
                                        className="h-20 text-center text-4xl font-bold text-slate-900 rounded-2xl border-2 border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/20"
                                        min="1"
                                        max="100"
                                    />
                                    <Baby className="absolute left-6 top-1/2 h-8 w-8 -translate-y-1/2 text-slate-400" />
                                </div>
                                {Number(formData.age) > 0 && Number(formData.age) < 18 && (
                                    <div className="mt-6 flex items-center gap-3 rounded-xl bg-amber-50 p-4 text-amber-800 border border-amber-100">
                                        <span className="text-2xl">⚠️</span>
                                        <p className="font-medium">Mostraremos solo clínicas certificadas para menores de edad.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="space-y-8">
                            <div className="text-center">
                                <h2 className="text-3xl font-bold text-slate-900">¿Qué está consumiendo?</h2>
                                <p className="mt-2 text-lg text-slate-600">Selecciona la categoría que mejor describa la situación.</p>
                            </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {friendlyCategories.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => updateField('disorder', item.id)}
                                        className={cn(
                                            "group relative flex flex-col items-start gap-3 rounded-xl border-2 p-5 text-left transition-all hover:border-primary hover:shadow-md",
                                            formData.disorder === item.id ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-slate-100 bg-white"
                                        )}
                                    >
                                        <div className={cn("rounded-lg p-3 transition-colors", item.bg, item.color)}>
                                            <item.icon className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <span className="block text-lg font-bold text-slate-900">{item.label}</span>
                                            <span className="text-sm text-slate-500">{item.desc}</span>
                                        </div>
                                        {formData.disorder === item.id && (
                                            <div className="absolute right-4 top-4 h-3 w-3 rounded-full bg-primary" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 5 && (
                        <div className="space-y-8">
                            <div className="text-center">
                                <h2 className="text-3xl font-bold text-slate-900">Ubicación Preferida</h2>
                                <p className="mt-2 text-lg text-slate-600">¿Dónde te gustaría encontrar el tratamiento?</p>
                            </div>
                            <div className="grid gap-3 max-h-[400px] overflow-y-auto pr-2">
                                {cities.map((city) => (
                                    <button
                                        key={city}
                                        onClick={() => updateField('location', city)}
                                        className={cn(
                                            "flex items-center justify-between rounded-xl border-2 p-5 transition-all hover:border-primary hover:bg-slate-50",
                                            formData.location === city ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-slate-100 bg-white shadow-sm"
                                        )}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="rounded-full bg-slate-100 p-2 text-slate-500">
                                                <MapPin className={cn("h-5 w-5", formData.location === city && "text-primary")} />
                                            </div>
                                            <span className="text-lg font-medium text-slate-900">{city}</span>
                                        </div>
                                        {formData.location === city && <div className="h-4 w-4 rounded-full bg-primary" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </CardContent>
                <CardFooter className="flex justify-between border-t bg-slate-50 p-8">
                    <Button
                        variant="ghost"
                        onClick={handleBack}
                        className="gap-2 text-slate-500 hover:text-slate-900"
                        size="lg"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        {step === 1 ? 'Cancelar' : 'Atrás'}
                    </Button>
                    <Button
                        onClick={handleNext}
                        disabled={!isStepValid()}
                        className="gap-2 px-8"
                        size="lg"
                    >
                        {step === 5 ? 'Ver Resultados' : 'Siguiente'}
                        <ArrowRight className="h-5 w-5" />
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
