import { MeetingGenerator } from "@/components/features/meetings/MeetingGenerator";
import { Button } from "@/components/ui/button";
import { Plus, History } from "lucide-react";

export default async function ProjectMeetingsPage({ params }: { params: { id: string } }) {
    // Dans une version plus avancée, on filtrerait les meetings par params.id

    return (
        <div className="flex flex-col gap-6 h-[calc(100vh-8rem)]">
            <div className="flex items-center justify-between shrink-0">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                        Réunions & Compte-Rendus
                    </h2>
                    <p className="text-zinc-500">
                        Générez vos CR instantanément à partir de vos notes via l'IA Antigravity.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline">
                        <History className="mr-2 h-4 w-4" />
                        Historique
                    </Button>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Nouvelle Réunion
                    </Button>
                </div>
            </div>

            <div className="flex-1 min-h-0">
                <MeetingGenerator />
            </div>
        </div>
    );
}
