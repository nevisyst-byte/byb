import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Calendar, AlertTriangle, TrendingUp } from "lucide-react";

interface KPICardsProps {
    totalBudget: number;
    committedBudget: number;
    riskCount: number;
    riskCriticalCount: number;
    progress: number;
    deliveryDate: string;
}

export function KPICards({ totalBudget, committedBudget, riskCount, riskCriticalCount, progress, deliveryDate }: KPICardsProps) {
    const committedPercentage = totalBudget > 0 ? Math.round((committedBudget / totalBudget) * 100) : 0;
    const format = (val: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Budget Global</CardTitle>
                    <DollarSign className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{format(totalBudget)}</div>
                    <p className="text-xs text-zinc-500">
                        <span className="text-emerald-500 font-medium">+2.1%</span> vs
                        prévisionnel
                    </p>
                    <div className="mt-2 h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
                        <div
                            className="h-full rounded-full bg-blue-500"
                            style={{ width: `${committedPercentage}%` }}
                        />
                    </div>
                    <p className="mt-1 text-xs text-zinc-500">{committedPercentage}% engagé</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Planning</CardTitle>
                    <Calendar className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">J-120</div>
                    <p className="text-xs text-zinc-500">Livraison : {deliveryDate}</p>
                    <div className="mt-2 flex items-center gap-2">
                        <Badge variant="warning">Retard : 3j</Badge>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Risques Actifs</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{riskCount}</div>
                    <p className="text-xs text-zinc-500">Dont {riskCriticalCount} critiques</p>
                    <div className="mt-2 flex gap-1">
                        {/* Visualisation simple des risques */}
                        {Array.from({ length: Math.min(riskCount, 5) }).map((_, i) => (
                            <div key={i} className={`h-2 w-4 rounded-sm ${i < riskCriticalCount ? 'bg-red-500' : 'bg-amber-500'}`} />
                        ))}
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avancement</CardTitle>
                    <TrendingUp className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{progress}%</div>
                    <p className="text-xs text-zinc-500">Phase : Travaux (GO)</p>
                    <div className="mt-2 h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
                        <div
                            className="h-full rounded-full bg-emerald-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
