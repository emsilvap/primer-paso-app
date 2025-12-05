import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter } from '../ui/Card';
import { Button } from '../ui/Button';
import { CheckCircle2, AlertTriangle, XCircle, ArrowRight, Activity, Beer, Pill, HeartCrack, Smartphone } from 'lucide-react';
import { cn } from '../../lib/utils';

type AssessmentType = 'alcohol' | 'drugs' | 'mood' | 'gambling' | null;
type RiskLevel = 'low' | 'medium' | 'high';

interface Question {
    id: string;
    text: string;
    options: { label: string; points: number }[];
}

const QUESTIONS: Record<string, Question[]> = {
    alcohol: [
        {
            id: 'a1',
            text: '¿Cada cuándo te tomas una copa o cerveza?',
            options: [
                { label: 'Nunca o casi nunca', points: 0 },
                { label: '1 vez al mes', points: 1 },
                { label: '2-4 veces al mes', points: 2 },
                { label: '2-3 veces a la semana', points: 3 },
                { label: '4 o más veces a la semana', points: 4 },
            ]
        },
        {
            id: 'a2',
            text: '¿Cuántas copas tomas en un día típico cuando bebes?',
            options: [
                { label: '1 o 2', points: 0 },
                { label: '3 o 4', points: 1 },
                { label: '5 o 6', points: 2 },
                { label: '7 a 9', points: 3 },
                { label: '10 o más', points: 4 },
            ]
        },
        {
            id: 'a3',
            text: '¿Te ha pasado que al día siguiente no te acuerdas de lo que hiciste?',
            options: [
                { label: 'Nunca', points: 0 },
                { label: 'Menos de una vez al mes', points: 1 },
                { label: 'Mensualmente', points: 2 },
                { label: 'Semanalmente', points: 3 },
                { label: 'Diario o casi diario', points: 4 },
            ]
        }
    ],
    drugs: [
        {
            id: 'd1',
            text: '¿Has faltado al trabajo o escuela por consumir o por la "cruda"?',
            options: [
                { label: 'No', points: 0 },
                { label: 'Sí, alguna vez', points: 2 },
                { label: 'Sí, frecuentemente', points: 4 },
            ]
        },
        {
            id: 'd2',
            text: '¿Sientes que necesitas consumir para "aguantar" el día?',
            options: [
                { label: 'No', points: 0 },
                { label: 'A veces', points: 2 },
                { label: 'Sí, siempre', points: 4 },
            ]
        },
        {
            id: 'd3',
            text: '¿Has intentado dejarlo y no has podido?',
            options: [
                { label: 'No he intentado / No consumo', points: 0 },
                { label: 'Sí, pero recaí', points: 4 },
            ]
        }
    ],
    mood: [
        {
            id: 'm1',
            text: '¿Te has sentido nervioso, ansioso o con los nervios de punta?',
            options: [
                { label: 'Nunca', points: 0 },
                { label: 'Varios días', points: 1 },
                { label: 'Más de la mitad de los días', points: 2 },
                { label: 'Casi todos los días', points: 3 },
            ]
        },
        {
            id: 'm2',
            text: '¿Has sentido que no vale la pena vivir o has pensado en hacerte daño?',
            options: [
                { label: 'Nunca', points: 0 },
                { label: 'Alguna vez', points: 5 }, // High risk trigger
            ]
        },
        {
            id: 'm3',
            text: '¿Has perdido interés o placer por hacer las cosas?',
            options: [
                { label: 'No', points: 0 },
                { label: 'Sí, frecuentemente', points: 2 },
            ]
        }
    ],
    gambling: [
        {
            id: 'g1',
            text: '¿Has apostado más dinero del que podías permitirte perder?',
            options: [
                { label: 'No', points: 0 },
                { label: 'Sí', points: 3 },
            ]
        },
        {
            id: 'g2',
            text: '¿Has pedido dinero prestado o vendido algo para apostar?',
            options: [
                { label: 'No', points: 0 },
                { label: 'Sí', points: 3 },
            ]
        }
    ]
};

export function SelfAssessmentTool() {
    const navigate = useNavigate();
    const [started, setStarted] = useState(false);
    const [type, setType] = useState<AssessmentType>(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);

    const handleStart = (selectedType: AssessmentType) => {
        setType(selectedType);
        setStarted(true);
        setCurrentQuestionIndex(0);
        setScore(0);
    };

    const handleAnswer = (points: number) => {
        const newScore = score + points;
        setScore(newScore);

        if (type && currentQuestionIndex < QUESTIONS[type].length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            setFinished(true);
        }
    };

    const getRiskLevel = (): RiskLevel => {
        if (score >= 8) return 'high';
        if (score >= 4) return 'medium';
        return 'low';
    };

    const renderOnboarding = () => (
        <div className="text-center space-y-8 animate-in fade-in duration-500">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">
                <Activity className="h-10 w-10 text-primary" />
            </div>
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Conoce tu Semáforo de Riesgo</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Toma 3 minutos. Es 100% anónimo. No guardamos tus respuestas.
                </p>
            </div>

            <div className="space-y-4">
                <p className="font-medium text-slate-900">¿Qué es lo que más te preocupa hoy?</p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Button variant="outline" className="h-auto flex-col gap-2 p-6" onClick={() => handleStart('alcohol')}>
                        <Beer className="h-8 w-8 text-amber-500" />
                        <span>Alcohol</span>
                    </Button>
                    <Button variant="outline" className="h-auto flex-col gap-2 p-6" onClick={() => handleStart('drugs')}>
                        <Pill className="h-8 w-8 text-slate-600" />
                        <span>Otras Sustancias</span>
                    </Button>
                    <Button variant="outline" className="h-auto flex-col gap-2 p-6" onClick={() => handleStart('mood')}>
                        <HeartCrack className="h-8 w-8 text-rose-500" />
                        <span>Ánimo / Ansiedad</span>
                    </Button>
                    <Button variant="outline" className="h-auto flex-col gap-2 p-6" onClick={() => handleStart('gambling')}>
                        <Smartphone className="h-8 w-8 text-purple-500" />
                        <span>Juego / Apuestas</span>
                    </Button>
                </div>
            </div>
        </div>
    );

    const renderQuestion = () => {
        if (!type) return null;
        const question = QUESTIONS[type][currentQuestionIndex];
        const progress = ((currentQuestionIndex + 1) / QUESTIONS[type].length) * 100;

        return (
            <div className="animate-in slide-in-from-right duration-300">
                <div className="mb-6">
                    <div className="flex justify-between text-sm text-slate-500 mb-2">
                        <span>Pregunta {currentQuestionIndex + 1} de {QUESTIONS[type].length}</span>
                        <span>Check-up</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                            className="h-full bg-primary transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                <h2 className="mb-8 text-2xl font-bold text-slate-900 text-center">{question.text}</h2>

                <div className="grid gap-3">
                    {question.options.map((option, idx) => (
                        <Button
                            key={idx}
                            variant="outline"
                            size="lg"
                            className="justify-start text-left h-auto py-4 px-6 hover:border-primary hover:bg-primary/5 hover:text-primary"
                            onClick={() => handleAnswer(option.points)}
                        >
                            {option.label}
                        </Button>
                    ))}
                </div>
            </div>
        );
    };

    const renderResults = () => {
        const risk = getRiskLevel();
        const config = {
            low: {
                color: 'text-green-600',
                bg: 'bg-green-50',
                border: 'border-green-200',
                icon: CheckCircle2,
                title: 'RIESGO BAJO (Zona Verde)',
                msg: 'Tu consumo parece estar bajo control, pero mantente atento.',
                action: 'Lee nuestros tips de prevención',
                btnVariant: 'outline' as const,
                btnAction: undefined
            },
            medium: {
                color: 'text-amber-600',
                bg: 'bg-amber-50',
                border: 'border-amber-200',
                icon: AlertTriangle,
                title: 'RIESGO MEDIO (Zona Amarilla)',
                msg: 'Hay señales de alerta. Tu consumo podría estar afectando áreas de tu vida.',
                action: 'Agenda una Videoconsulta de orientación',
                btnVariant: 'primary' as const,
                btnAction: () => navigate('/telehealth')
            },
            high: {
                color: 'text-red-600',
                bg: 'bg-red-50',
                border: 'border-red-200',
                icon: XCircle,
                title: 'RIESGO ALTO (Zona Roja)',
                msg: 'Tu salud y bienestar están en riesgo elevado. Es importante actuar ya.',
                action: 'Ver Centros de Rehabilitación Recomendados',
                btnVariant: 'danger' as const,
                btnAction: () => navigate('/results')
            }
        };

        const result = config[risk];
        const Icon = result.icon;

        return (
            <div className="text-center animate-in zoom-in duration-300">
                <div className={cn("mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border-4", result.bg, result.border)}>
                    <Icon className={cn("h-12 w-12", result.color)} />
                </div>

                <h2 className={cn("text-2xl font-bold mb-2", result.color)}>{result.title}</h2>
                <p className="text-lg text-slate-600 mb-8">{result.msg}</p>

                <div className="space-y-3">
                    <Button
                        size="lg"
                        variant={result.btnVariant}
                        className="w-full gap-2"
                        onClick={result.btnAction || (() => window.location.reload())}
                    >
                        {result.action}
                        <ArrowRight className="h-5 w-5" />
                    </Button>

                    {risk !== 'low' && (
                        <Button variant="ghost" className="w-full" onClick={() => navigate('/chat-placeholder')}>
                            Hablar con Asistente IA
                        </Button>
                    )}

                    <Button variant="ghost" size="sm" onClick={() => window.location.reload()} className="text-slate-400">
                        Repetir Test
                    </Button>
                </div>
            </div>
        );
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <Card className="shadow-xl border-slate-100">
                <CardContent className="p-8">
                    {!started && renderOnboarding()}
                    {started && !finished && renderQuestion()}
                    {finished && renderResults()}
                </CardContent>
                <CardFooter className="justify-center border-t bg-slate-50 p-4 text-xs text-slate-400">
                    <p>Esta herramienta es orientativa y no sustituye un diagnóstico médico profesional.</p>
                </CardFooter>
            </Card>
        </div>
    );
}
