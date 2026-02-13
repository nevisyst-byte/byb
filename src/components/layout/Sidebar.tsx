"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Projets", href: "/projects", icon: FolderKanban },
    { name: "Planning", href: "/planning", icon: CalendarDays },
    { name: "Budget", href: "/budget", icon: CircleDollarSign },
    { name: "Documents", href: "/documents", icon: FileText },
    { name: "Réunions & CR", href: "/meetings", icon: Users },
    { name: "Risques", href: "/risks", icon: AlertTriangle },
    { name: "IT & Sûreté", href: "/it-security", icon: Server },
    { name: "Dialogue Social", href: "/social", icon: MessageSquare },
    { name: "Mobilier & Dém.", href: "/moving", icon: Truck },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-full w-64 flex-col border-r bg-white dark:bg-zinc-950 dark:border-zinc-800">
            <div className="flex h-16 items-center px-6 border-b dark:border-zinc-800">
                <BrainCircuit className="h-6 w-6 text-blue-600 mr-2" />
                <span className="text-lg font-bold">Project Tower</span>
            </div>
            <div className="flex-1 overflow-y-auto py-4">
                <nav className="space-y-1 px-3">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                    isActive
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
            <div className="border-t p-4 dark:border-zinc-800">
                <Link
                    href="/settings"
                    className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
                >
                    <Settings className="h-4 w-4" />
                    Paramètres
                </Link>
            </div>
        </div>
    );
}
