import { MOCK_POSTS } from '../data/mockData';
import { Card, CardContent, CardFooter, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { MessageSquare, Heart, Share2, PlusCircle } from 'lucide-react';

export function CommunityPage() {
    return (
        <div className="container mx-auto min-h-screen px-4 py-8 pb-24 md:pb-8">
            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 text-center md:text-left md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Comunidad Anónima</h1>
                    <p className="mt-2 text-slate-600">Un espacio seguro para compartir, leer y sanar sin juicios.</p>
                </div>
                <Button className="gap-2 shadow-lg shadow-primary/20" size="lg">
                    <PlusCircle className="h-5 w-5" />
                    Nuevo Post Anónimo
                </Button>
            </div>

            <div className="grid gap-8 lg:grid-cols-4">
                {/* Sidebar Topics */}
                <div className="lg:col-span-1">
                    <Card className="sticky top-24">
                        <CardHeader>
                            <h3 className="font-bold text-slate-900">Temas Populares</h3>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {['Solo por hoy', 'Familiares', 'Recaídas', 'Primeros Pasos', 'Salud Mental', 'Victorias'].map((topic) => (
                                <button
                                    key={topic}
                                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-primary"
                                >
                                    <span>{topic}</span>
                                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                                        {Math.floor(Math.random() * 50) + 1}
                                    </span>
                                </button>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Feed */}
                <div className="lg:col-span-3 space-y-6">
                    {MOCK_POSTS.map((post) => (
                        <Card key={post.id} className="overflow-hidden transition-shadow hover:shadow-md">
                            <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
                                <div className="h-10 w-10 overflow-hidden rounded-full bg-slate-100">
                                    <img src={post.author_avatar} alt="Avatar" className="h-full w-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-semibold text-slate-900">{post.author_name}</h3>
                                        <span className="text-xs text-slate-400">{post.created_at}</span>
                                    </div>
                                    <Badge variant="secondary" className="mt-1 text-xs font-normal">
                                        {post.category}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <h4 className="mb-2 text-lg font-bold text-slate-900">{post.title}</h4>
                                <p className="text-slate-600 leading-relaxed">{post.content}</p>
                            </CardContent>
                            <CardFooter className="border-t bg-slate-50/50 py-3">
                                <div className="flex w-full gap-4">
                                    <button className="flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-red-500">
                                        <Heart className="h-4 w-4" />
                                        <span>{post.likes}</span>
                                    </button>
                                    <button className="flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-blue-500">
                                        <MessageSquare className="h-4 w-4" />
                                        <span>{post.comments_count}</span>
                                    </button>
                                    <button className="ml-auto flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-900">
                                        <Share2 className="h-4 w-4" />
                                        <span className="hidden sm:inline">Compartir</span>
                                    </button>
                                </div>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
