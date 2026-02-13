import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, MapPin, Calendar, ArrowRight, Building2, TrendingUp, AlertTriangle } from "lucide-react";
import prisma from "@/lib/prisma";
import Link from "next/link";

// Formatage monétaire
const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);
};

export default async function PortfolioPage() {
  // Récupération des projets depuis la DB
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="flex flex-col gap-8">
      {/* Header Portfolio */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-800 to-blue-900 p-10 text-white shadow-xl">
        <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight">Portfolio Immobilier</h1>
            <p className="text-blue-100 text-lg opacity-90 max-w-xl">
              Vue d'ensemble stratégique de vos opérations. {projects.length} projets actifs en cours de pilotage.
            </p>
          </div>
          <Button size="lg" className="bg-white text-blue-900 hover:bg-zinc-100 font-bold border-0">
            <Plus className="mr-2 h-5 w-5" />
            Nouveau Projet
          </Button>
        </div>
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl"></div>
      </div>

      {/* KPI Global Portfolio (Fake aggregation for now) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-zinc-500 font-medium">Total Projets</p>
              <h3 className="text-2xl font-bold">{projects.length}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-zinc-500 font-medium">Avancement Global</p>
              <h3 className="text-2xl font-bold">28%</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-full bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-zinc-500 font-medium">Points d'attention</p>
              <h3 className="text-2xl font-bold">12</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
          <Building2 className="h-5 w-5 text-zinc-400" />
          Liste des Opérations
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`} className="block h-full group">
              <Card className="h-full border-zinc-200 dark:border-zinc-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-blue-500/50 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start mb-2">
                    <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">
                      {project.status}
                    </Badge>
                    <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{project.typology}</span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">{project.name}</CardTitle>
                  <p className="text-sm text-zinc-500 flex items-center gap-1.5 mt-1">
                    <MapPin className="h-3.5 w-3.5" /> {project.location}
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Visual Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-medium text-zinc-500">
                      <span>Progression</span>
                      <span className="text-zinc-900 dark:text-zinc-100">{project.progress}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-1000 ease-out"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                    <div>
                      <p className="text-xs text-zinc-500 mb-1 flex items-center gap-1"><Calendar className="h-3 w-3" /> Livraison</p>
                      <p className="font-semibold text-sm">{project.deliveryDate}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-zinc-500 mb-1">Budget Initial</p>
                      <p className="font-semibold text-sm">{formatCurrency(project.budgetTotal)}</p>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <span className="text-sm font-medium text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Accéder au tableau de bord <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}

          {/* Add New Card - Minimalist */}
          <button className="flex flex-col items-center justify-center h-full min-h-[300px] rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50/50 p-6 transition-all hover:border-blue-500 hover:bg-blue-50/50 dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-blue-500/50 dark:hover:bg-blue-900/10 group">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm border border-zinc-100 mb-4 group-hover:scale-110 transition-transform">
              <Plus className="h-8 w-8 text-blue-500" />
            </div>
            <p className="font-bold text-lg text-zinc-900 dark:text-zinc-50">Nouveau Projet</p>
            <p className="text-sm text-zinc-500 text-center max-w-[200px] mt-2">Configurer une nouvelle opération immobilière</p>
          </button>
        </div>
      </div>
    </div>
  );
}
