import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Calendar, AlertTriangle, TrendingUp } from "lucide-react";

export function KPICards() {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Budget Global</CardTitle>
                    <DollarSign className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">24.5M €</div>
                    <p className="text-xs text-zinc-500">
                        <span className="text-emerald-500 font-medium">+2.1%</span> vs
                        prévisionnel
                    </p>
                    <div className="mt-2 h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
                        <div
                            className="h-full rounded-full bg-blue-500"
                            style={{ width: "45%" }}
                        />
                    </div>
                    <p className="mt-1 text-xs text-zinc-500">45% engagé</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Planning</CardTitle>
                    <Calendar className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">J-120</div>
                    <p className="text-xs text-zinc-500">Livraison estimée : 15 Oct</p>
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
                    <div className="text-2xl font-bold">5</div>
                    <p className="text-xs text-zinc-500">Dont 2 critiques</p>
                    <div className="mt-2 flex gap-1">
                        <div className="h-2 w-4 rounded-sm bg-red-500" />
                        <div className="h-2 w-4 rounded-sm bg-red-500" />
                        <div className="h-2 w-4 rounded-sm bg-amber-500" />
                        <div className="h-2 w-4 rounded-sm bg-amber-500" />
                        <div className="h-2 w-4 rounded-sm bg-green-500" />
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avancement</CardTitle>
                    <TrendingUp className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">32%</div>
                    <p className="text-xs text-zinc-500">Phase : Travaux (GO)</p>
                    <div className="mt-2 h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
                        <div
                            className="h-full rounded-full bg-emerald-500"
                            style={{ width: "32%" }}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
