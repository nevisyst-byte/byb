import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, MapPin, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

const projects = [
    {
        id: 1,
        name: "Siège Social Alpha",
        typology: "Tertiaire / IGH",
        location: "Paris La Défense",
        status: "Travaux",
        progress: 32,
        budget: "24.5M €",
        delivery: "Oct 2026",
    },
    {
        id: 2,
        name: "Logistique Beta",
        typology: "Industriel / ICPE",
        location: "Lyon St-Exupéry",
        status: "APD",
        progress: 15,
        budget: "12.8M €",
        delivery: "Juin 2027",
    },
    {
        id: 3,
        name: "Campus Innovation",
        typology: "ERP / Enseignement",
        location: "Saclay",
        status: "Esquisse",
        progress: 5,
        budget: "45.0M €",
        delivery: "Sept 2028",
    },
];

export default function ProjectsPage() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                        Portefeuille Projets
                    </h2>
                    <p className="text-zinc-500">
                        Gestion centralisée des opérations immobilières.
                    </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Nouveau Projet
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <Card key={project.id} className="hover:border-blue-500 transition-colors cursor-pointer group">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <Badge variant={project.status === 'Travaux' ? 'default' : 'secondary'}>{project.status}</Badge>
                                <Button variant="ghost" size="icon" className="-mt-2 -mr-2 text-zinc-400 group-hover:text-blue-500">
                                    <ArrowRight className="h-4 w-4" />
                                </Button>
                            </div>
                            <CardTitle className="pt-2">{project.name}</CardTitle>
                            <p className="text-xs text-zinc-500 font-normal flex items-center gap-1">
                                <MapPin className="h-3 w-3" /> {project.location}
                            </p>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Typologie</span>
                                <span className="font-medium">{project.typology}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Livraison</span>
                                <span className="font-medium flex items-center gap-1">
                                    <Calendar className="h-3 w-3" /> {project.delivery}
                                </span>
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                    <span className="text-zinc-500">Avancement</span>
                                    <span className="font-semibold text-blue-600">{project.progress}%</span>
                                </div>
                                <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
                                    <div className="h-full rounded-full bg-blue-500" style={{ width: `${project.progress}%` }} />
                                </div>
                            </div>
                            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
                                <span className="text-xs text-zinc-500">Budget</span>
                                <span className="text-sm font-bold">{project.budget}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {/* Empty State / Add New Card */}
                <button className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50/50 p-6 transition-colors hover:border-blue-500 hover:bg-blue-50/50 dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-blue-500/50 dark:hover:bg-blue-900/10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 mb-4">
                        <Plus className="h-6 w-6 text-zinc-400" />
                    </div>
                    <p className="font-medium text-zinc-900 dark:text-zinc-50">Créer un nouveau projet</p>
                    <p className="text-sm text-zinc-500">Démarrer une nouvelle opération</p>
                </button>
            </div>
        </div>
    );
}
