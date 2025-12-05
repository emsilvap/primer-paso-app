import { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/Card';
import { Input } from '../ui/Input';
import { MessageCircle, X, Send, Phone, Bot } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
}

export function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: 'Hola, soy tu asistente de PrimerPaso. Estoy aquí para escucharte sin juzgar. ¿Cómo te sientes hoy?',
            sender: 'bot',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            text: inputValue,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages((prev) => [...prev, userMsg]);
        setInputValue('');

        // Simple keyword-based response logic
        setTimeout(() => {
            let botResponseText = "Entiendo. Cuéntame más, estoy aquí para apoyarte.";
            const lowerInput = userMsg.text.toLowerCase();

            if (lowerInput.includes('suicid') || lowerInput.includes('morir') || lowerInput.includes('matar')) {
                botResponseText = "Siento mucho que estés pasando por esto. Por favor, recuerda que no estás solo. Si estás en peligro inmediato, llama al 911 o a la Línea de la Vida al 800 911 2000.";
            } else if (lowerInput.includes('drog') || lowerInput.includes('alcohol')) {
                botResponseText = "El consumo de sustancias es un reto difícil. ¿Estás buscando ayuda para ti o para alguien más?";
            } else if (lowerInput.includes('anexo') || lowerInput.includes('legal')) {
                botResponseText = "Los centros de rehabilitación deben estar regulados por COFEPRIS y CONADIC. En nuestra plataforma solo mostramos opciones verificadas.";
            } else if (lowerInput.includes('hijo') || lowerInput.includes('familiar')) {
                botResponseText = "Es muy duro ver sufrir a un ser querido. Lo mejor es mantener la calma y buscar orientación profesional. ¿Te gustaría ver clínicas especializadas?";
            }

            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: botResponseText,
                sender: 'bot',
                timestamp: new Date()
            };
            setMessages((prev) => [...prev, botMsg]);
        }, 1000);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <>
            {/* Floating Button */}
            <Button
                className={cn(
                    "fixed bottom-20 right-4 z-50 h-14 w-14 rounded-full shadow-xl transition-all duration-300 md:bottom-8",
                    isOpen ? "rotate-90 scale-0 opacity-0" : "scale-100 opacity-100"
                )}
                onClick={() => setIsOpen(true)}
            >
                <MessageCircle className="h-8 w-8" />
            </Button>

            {/* Chat Window */}
            <div
                className={cn(
                    "fixed bottom-20 right-4 z-50 w-[90vw] max-w-[380px] transition-all duration-300 md:bottom-8",
                    isOpen ? "translate-y-0 opacity-100" : "translate-y-10 pointer-events-none opacity-0"
                )}
            >
                <Card className="flex h-[500px] flex-col overflow-hidden border-primary/20 shadow-2xl">
                    <CardHeader className="flex flex-row items-center justify-between bg-primary p-4 text-primary-foreground">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                                <Bot className="h-5 w-5" />
                            </div>
                            <div>
                                <CardTitle className="text-base">Primer Respondiente IA</CardTitle>
                                <p className="text-xs text-blue-100">Confidencial y Seguro</p>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 rounded-full p-0 text-white hover:bg-white/20"
                            onClick={() => setIsOpen(false)}
                        >
                            <X className="h-5 w-5" />
                        </Button>
                    </CardHeader>

                    <CardContent className="flex-1 overflow-y-auto bg-slate-50 p-4">
                        <div className="space-y-4">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={cn(
                                        "flex w-max max-w-[80%] flex-col gap-1 rounded-2xl px-4 py-2 text-sm",
                                        msg.sender === 'user'
                                            ? "ml-auto bg-primary text-primary-foreground rounded-tr-none"
                                            : "bg-white text-slate-800 shadow-sm rounded-tl-none"
                                    )}
                                >
                                    <p>{msg.text}</p>
                                    <span className={cn("text-[10px]", msg.sender === 'user' ? "text-blue-100" : "text-slate-400")}>
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>
                    </CardContent>

                    {/* Emergency Banner */}
                    <div className="bg-red-50 px-4 py-2">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-red-600">¿Crisis inmediata?</span>
                            <Button
                                variant="danger"
                                size="sm"
                                className="h-7 px-3 text-xs"
                                onClick={() => window.open('tel:911')}
                            >
                                <Phone className="mr-1 h-3 w-3" />
                                Llamar 911
                            </Button>
                        </div>
                    </div>

                    <CardFooter className="border-t bg-white p-3">
                        <div className="flex w-full items-center gap-2">
                            <Input
                                placeholder="Escribe tu mensaje..."
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="rounded-full bg-slate-50"
                            />
                            <Button
                                size="sm"
                                className="h-10 w-10 rounded-full p-0"
                                onClick={handleSend}
                                disabled={!inputValue.trim()}
                            >
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardFooter>
                </Card>
            </div>
        </>
    );
}
