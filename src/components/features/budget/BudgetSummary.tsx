import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, PieChart, Wallet, AlertCircle } from "lucide-react";

export function BudgetSummary() {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Budget Initial</CardTitle>
                    <DollarSign className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">24,500,000 €</div>
                    <p className="text-xs text-zinc-500">Validé COPIL 12/01/2025</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Engagé à date</CardTitle>
                    <PieChart className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">11,025,000 €</div>
                    <p className="text-xs text-zinc-500">45% du budget total</p>
                    <div className="mt-2 h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
                        <div className="h-full rounded-full bg-blue-500" style={{ width: "45%" }} />
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Facturé / Payé</CardTitle>
                    <Wallet className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">4,250,000 €</div>
                    <div className="flex justify-between text-xs text-zinc-500">
                        <span>Payé : 3.8M € (89%)</span>
                        <span className="text-amber-500">En attente : 450k €</span>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">EAC (Fin de chantier)</CardTitle>
                    <AlertCircle className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-red-600">25,120,000 €</div>
                    <p className="text-xs text-red-500 font-medium">
                        Dérive projetée : +620k € (+2.5%)
                    </p>
                    <p className="text-xs text-zinc-400 mt-1">Cause : Aléas fondations + Avenant Elec</p>
                </CardContent>
            </Card>
        </div>
    );
}
