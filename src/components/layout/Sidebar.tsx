"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    FolderKanban,
    CalendarDays,
    CircleDollarSign,
    FileText,
    Users,
    AlertTriangle,
    Server,
    MessageSquare,
    Truck,
    Settings,
    BrainCircuit,
    ArrowLeft,
    PieChart,
    Building2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

export function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    // Détection du contexte projet via l'URL
    // Pattern: /projects/[id]/...
    const projectMatch = pathname?.match(/^\/projects\/([^\/]+)/);
    const projectId = projectMatch ? projectMatch[1] : null;
    const isProjectContext = !!projectId;

    // Menu Global (Portfolio)
    const globalNavigation = [
        { name: "Portfolio", href: "/", icon: FolderKanban },
        { name: "Statistiques", href: "/stats", icon: PieChart },
        { name: "Entreprises", href: "/companies", icon: Building2 },
        { name: "Paramètres", href: "/settings", icon: Settings },
    ];

    // Menu Projet (Contextuel)
    const projectNavigation = projectId ? [
        { name: "Dashboard", href: `/projects/${projectId}`, icon: LayoutDashboard },
        { name: "Planning", href: `/projects/${projectId}/planning`, icon: CalendarDays },
        { name: "Budget", href: `/projects/${projectId}/budget`, icon: CircleDollarSign },
        { name: "Documents", href: `/projects/${projectId}/documents`, icon: FileText },
        { name: "Réunions & CR", href: `/projects/${projectId}/meetings`, icon: Users },
        { name: "Risques", href: `/projects/${projectId}/risks`, icon: AlertTriangle },
        { name: "IT & Sûreté", href: `/projects/${projectId}/it-security`, icon: Server },
        { name: "Dialogue Social", href: `/projects/${projectId}/social`, icon: MessageSquare },
        { name: "Mobilier & Dém.", href: `/projects/${projectId}/moving`, icon: Truck },
    ] : [];

    const currentNav = isProjectContext ? projectNavigation : globalNavigation;

    return (
        <div className="flex h-full w-64 flex-col border-r bg-white dark:bg-zinc-950 dark:border-zinc-800 transition-all duration-300">
            <div className="flex h-16 items-center px-6 border-b dark:border-zinc-800">
                <BrainCircuit className="h-6 w-6 text-blue-600 mr-2" />
                <span className="text-lg font-bold">Project Tower</span>
            </div>

            {isProjectContext && (
                <div className="px-4 pt-4">
                    <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                        onClick={() => router.push('/')}
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Retour Portfolio
                    </Button>
                </div>
            )}

            <div className="flex-1 overflow-y-auto py-4">
                <nav className="space-y-1 px-3">
                    {currentNav.map((item) => {
                        // Logique de correspondance active plus souple pour les sous-routes
                        const isActive = pathname === item.href || (isProjectContext && pathname?.startsWith(item.href) && item.href !== `/projects/${projectId}`); // Eviter que dashboard soit actif sur les sous-pages si href est la racine du projet

                        // Correction pour le dashboard qui est la racine du projet
                        const isDashboardActive = item.href === `/projects/${projectId}` && pathname === item.href;
                        const finalActive = isProjectContext ? (item.href === `/projects/${projectId}` ? isDashboardActive : pathname?.startsWith(item.href)) : pathname === item.href;


                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                    finalActive
                                        ? "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400"
                                        : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
                                )}
                            >
                                <item.icon className="h-4 w-4" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {!isProjectContext && (
                <div className="border-t p-4 dark:border-zinc-800">
                    <div className="rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 p-4 text-white">
                        <p className="text-xs font-medium opacity-80">Licence Enterprise</p>
                        <p className="mt-1 text-sm font-bold">Stitch Corp.</p>
                    </div>
                </div>
            )}
        </div>
    );
}
