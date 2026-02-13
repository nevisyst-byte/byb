import { KPICards } from "@/components/features/dashboard/KPICards";
import { ProjectTimeline } from "@/components/features/dashboard/ProjectTimeline";
import { RecentActivity } from "@/components/features/dashboard/RecentActivity";
import { AIAssistant } from "@/components/features/dashboard/AIAssistant";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function DashboardPage() {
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
              Vue d'ensemble du projet "Siège Social Alpha"
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nouveau Projet
            </Button>
          </div>
        </div>

        <KPICards />

        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
          <ProjectTimeline />
        </div>

        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
          <RecentActivity />
          {/* Placeholder for verify future milestones or other widgets */}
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
