import { Link, useLocation } from 'react-router-dom';
import { Home, Map, Users, MessageCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

export function BottomNav() {
    const location = useLocation();
    const pathname = location.pathname;

    const navItems = [
        { icon: Home, label: 'Inicio', path: '/' },
        { icon: Map, label: 'Mapa', path: '/map' },
        { icon: Users, label: 'Comunidad', path: '/community' },
        { icon: MessageCircle, label: 'Chat', path: '/chat-placeholder' }, // Chat is usually a modal, but for nav structure
    ];

    return (
        <div className="fixed bottom-0 left-0 z-50 w-full border-t bg-white pb-safe pt-2 shadow-[0_-1px_3px_rgba(0,0,0,0.1)] md:hidden">
            <div className="flex justify-around">
                {navItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex flex-col items-center gap-1 p-2 text-xs font-medium transition-colors",
                                isActive ? "text-primary" : "text-slate-400 hover:text-slate-600"
                            )}
                        >
                            <item.icon className={cn("h-6 w-6", isActive && "fill-current")} />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
