import { BudgetSummary } from "@/components/features/budget/BudgetSummary";
import { BudgetTable } from "@/components/features/budget/BudgetTable";
import { EngagementChart } from "@/components/features/budget/EngagementChart";
import { Button } from "@/components/ui/button";
import { Download, Plus } from "lucide-react";

export default function BudgetPage() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                        Pilotage Budgétaire
                    </h2>
                    <p className="text-zinc-500">
                        Suivi des engagements, facturation et prévisionnel fin de chantier.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export Excel
                    </Button>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Saisir engagement
                    </Button>
                </div>
            </div>

            <BudgetSummary />

            <div className="grid gap-6 md:grid-cols-4">
                {/* Chart takes 2 cols on lg, Table takes full width mostly */}
                <EngagementChart />
                {/* Placeholder for another chart or info */}
                <div className="col-span-4 lg:col-span-2 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <h3 className="font-semibold mb-4">Répartition par catégorie</h3>
                    <div className="flex h-full items-center justify-center text-zinc-400 text-sm">
                        [Graphique Répartition]
                    </div>
                </div>
            </div>

            <BudgetTable />
        </div>
    );
}
