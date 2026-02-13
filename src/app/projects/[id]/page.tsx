import { KPICards } from "@/components/features/dashboard/KPICards";
import { ProjectTimeline } from "@/components/features/dashboard/ProjectTimeline";
import { RecentActivity } from "@/components/features/dashboard/RecentActivity";
import { AIAssistant } from "@/components/features/dashboard/AIAssistant";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import prisma from "@/lib/prisma";
import { redirect } from 'next/navigation';

export default async function ProjectDashboardPage({ params }: { params: { id: string } }) {
    const { id } = await params;

    // Récupération du projet par ID
    const project = await prisma.project.findUnique({
        where: { id },
        include: {
            budgetLines: true,
            risks: true
        }
    });

    if (!project) {
        redirect('/'); // Ou page 404 custom
    }

    // Calcul des agrégats pour les KPIs
    const totalBudget = project.budgetTotal;
    const committedBudget = project.budgetLines.reduce((acc, line) => acc + line.committed, 0);
    const riskCount = project.risks.length;
    const riskCriticalCount = project.risks.filter(r => r.impact === 'Élevé').length;

    return (
        <div className="flex h-full flex-col md:flex-row gap-6">
            {/* Main Content Area */}
            <div className="flex-1 space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                            Tableau de Bord
                        </h2>
                        <p className="text-zinc-500">
                            Vue d'ensemble du projet "{project.name}"
                        </p>
                    </div>
                </div>

                <KPICards
                    totalBudget={totalBudget}
                    committedBudget={committedBudget}
                    riskCount={riskCount}
                    riskCriticalCount={riskCriticalCount}
                    progress={project.progress}
                    deliveryDate={project.deliveryDate}
                />

                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
                    <ProjectTimeline currentProgress={project.progress} />
                </div>

                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
                    <RecentActivity />
                </div>

            </div>

            {/* Right Sidebar - AI Assistant */}
            <aside className="w-full md:w-80 shrink-0">
                <div className="sticky top-6 h-[calc(100vh-8rem)]">
                    <AIAssistant />
                </div>
            </aside>
        </div>
    );
}
