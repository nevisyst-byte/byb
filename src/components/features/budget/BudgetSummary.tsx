import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, PieChart, Wallet, AlertCircle } from "lucide-react";

interface BudgetSummaryProps {
    totalBudget: number;
    committed: number;
    invoiced: number;
}

export function BudgetSummary({ totalBudget, committed, invoiced }: BudgetSummaryProps) {
    const committedPercentage = totalBudget > 0 ? Math.round((committed / totalBudget) * 100) : 0;

    // Estimation simple EAC (reste à faire = budget - engagé + aléas arbitraires)
    // Dans un vrai cas, ce serait un calcul complexe ou une donnée de la DB.
    const eac = committed + (totalBudget - committed) * 1.05; // +5% d'aléas sur le reste
    const drift = eac - totalBudget;
    const driftPercentage = totalBudget > 0 ? (drift / totalBudget) * 100 : 0;

    const format = (val: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Budget Initial Global</CardTitle>
                    <DollarSign className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{format(totalBudget)}</div>
                    <p className="text-xs text-zinc-500">Donnée Projet</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Engagé à date (Lots)</CardTitle>
                    <PieChart className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{format(committed)}</div>
                    <p className="text-xs text-zinc-500">{committedPercentage}% du budget total</p>
                    <div className="mt-2 h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
                        <div className="h-full rounded-full bg-blue-500" style={{ width: `${committedPercentage}%` }} />
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Facturé</CardTitle>
                    <Wallet className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{format(invoiced)}</div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">EAC (Projection)</CardTitle>
                    <AlertCircle className="h-4 w-4 text-zinc-500" />
                </CardHeader>
                <CardContent>
                    <div className={`text-2xl font-bold ${drift > 0 ? 'text-red-600' : 'text-green-600'}`}>{format(eac)}</div>
                    <p className={`text-xs font-medium ${drift > 0 ? 'text-red-500' : 'text-green-500'}`}>
                        Dérive : {drift > 0 ? '+' : ''}{format(drift)} ({driftPercentage.toFixed(1)}%)
                    </p>
                    <p className="text-xs text-zinc-400 mt-1">Projection automatique (+5% aléas)</p>
                </CardContent>
            </Card>
        </div>
    );
}
