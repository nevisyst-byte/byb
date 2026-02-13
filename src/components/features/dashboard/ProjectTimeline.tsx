import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const phases = [
    { name: "Esquisse", status: "completed", date: "Jan - Fév" },
    { name: "Avant-Projet", status: "completed", date: "Mar - Mai" },
    { name: "Consultation", status: "completed", date: "Juin" },
    { name: "Travaux", status: "current", date: "Juil - Déc" },
    { name: "Livraison", status: "upcoming", date: "Jan 2026" },
];

interface ProjectTimelineProps {
    currentProgress: number;
}

export function ProjectTimeline({ currentProgress }: ProjectTimelineProps) {
    return (
        <Card className="col-span-3">
            <CardHeader>
                <CardTitle>Planning Global - Siège Social Alpha</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative pt-6 pb-2">
                    {/* Line */}
                    <div className="absolute top-1/2 left-0 h-1 w-full -translate-y-1/2 bg-zinc-100 dark:bg-zinc-800" />

                    <div className="relative z-10 flex justify-between">
                        {phases.map((phase, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div
                                    className={cn(
                                        "flex h-8 w-8 items-center justify-center rounded-full border-4 text-xs font-bold transition-all",
                                        phase.status === "completed" &&
                                        "border-emerald-500 bg-emerald-500 text-white",
                                        phase.status === "current" &&
                                        "border-blue-500 bg-white text-blue-600 dark:bg-zinc-950",
                                        phase.status === "upcoming" &&
                                        "border-zinc-200 bg-zinc-50 text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900"
                                    )}
                                >
                                    {phase.status === "completed" && "✓"}
                                    {phase.status === "current" && (
                                        <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                                    )}
                                </div>
                                <div className="mt-4 text-center">
                                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                        {phase.name}
                                    </p>
                                    <p className="text-xs text-zinc-500">{phase.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mt-8 rounded-lg bg-blue-50/50 p-4 border border-blue-100 dark:bg-blue-900/10 dark:border-blue-900/30">
                    <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">Phase en cours : TRAVAUX</h4>
                    <div className="w-full bg-zinc-200 rounded-full h-2.5 dark:bg-zinc-700">
                        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${currentProgress}%` }}></div>
                    </div>
                    <p className="text-xs text-blue-700 dark:text-blue-300 mt-2">Avancement physique : {currentProgress}% - Prochain jalon : "Hors d'eau" (15/09)</p>
                </div>
            </CardContent>
        </Card>
    );
}
