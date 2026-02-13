import { BudgetSummary } from "@/components/features/budget/BudgetSummary";
import { BudgetTable } from "@/components/features/budget/BudgetTable";
import { EngagementChart } from "@/components/features/budget/EngagementChart";
import { Button } from "@/components/ui/button";
import { Download, Plus } from "lucide-react";
import prisma from "@/lib/prisma";
import { redirect } from 'next/navigation';

export default async function ProjectBudgetPage({ params }: { params: { id: string } }) {
    const { id } = await params;

    const project = await prisma.project.findUnique({
        where: { id },
        include: { budgetLines: true }
    });

    if (!project) {
        redirect('/');
    }

    // Calcul des totaux depuis les lignes
    const committedTotal = project.budgetLines.reduce((acc, line) => acc + line.committed, 0);
    const invoicedTotal = project.budgetLines.reduce((acc, line) => acc + line.invoiced, 0);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                        Pilotage Budgétaire - {project.name}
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

            <BudgetSummary
                totalBudget={project.budgetTotal}
                committed={committedTotal}
                invoiced={invoicedTotal}
            />

            <div className="grid gap-6 md:grid-cols-4">
                <EngagementChart />
                <div className="col-span-4 lg:col-span-2 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <h3 className="font-semibold mb-4">Répartition par catégorie</h3>
                    <div className="flex h-full items-center justify-center text-zinc-400 text-sm">
                        [Graphique Répartition - À implémenter]
                    </div>
                </div>
            </div>

            <BudgetTable data={project.budgetLines} />
        </div>
    );
}
