import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, MessageSquare, CheckCircle2, AlertTriangle } from "lucide-react";

const activities = [
    {
        type: "document",
        icon: FileText,
        color: "text-blue-500",
        text: "Nouveau CR chantieur hébdomadaire ajouté",
        user: "Sophie Martin (MOE)",
        time: "Il y a 2h",
    },
    {
        type: "risk",
        icon: AlertTriangle,
        color: "text-amber-500",
        text: "Risque 'Retard approvisionnement menuiserie' qualifié",
        user: "Système",
        time: "Il y a 5h",
    },
    {
        type: "validation",
        icon: CheckCircle2,
        color: "text-green-500",
        text: "Devis travaux modificatifs N°12 validé",
        user: "Jean Dupont (MOA)",
        time: "Hier, 14:30",
    },
    {
        type: "comment",
        icon: MessageSquare,
        color: "text-zinc-500",
        text: "Commentaire sur le plan électrique R+2",
        user: "Bureau de contrôle",
        time: "Hier, 09:15",
    },
];

export function RecentActivity() {
    return (
        <Card className="col-span-3 lg:col-span-2">
            <CardHeader>
                <CardTitle>Activités Récentes</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-8">
                    {activities.map((activity, i) => (
                        <div key={i} className="flex">
                            <div className="mt-0.5 mr-4">
                                <div className={`flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 ${activity.color}`}>
                                    <activity.icon className="h-5 w-5" />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium leading-none">
                                    {activity.text}
                                </p>
                                <p className="text-xs text-zinc-500">
                                    {activity.user} • {activity.time}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
