import { Bell, Search, UserCircle } from "lucide-react";

export function TopBar() {
    return (
        <header className="flex h-16 items-center justify-between border-b bg-white px-6 dark:bg-zinc-950 dark:border-zinc-800">
            <div className="flex items-center gap-4">
                <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                    Vue d'ensemble
                </h1>
            </div>
            <div className="flex items-center gap-4">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
                    <input
                        type="search"
                        placeholder="Rechercher..."
                        className="h-9 w-64 rounded-md border border-zinc-200 bg-zinc-50 pl-9 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                    />
                </div>
                <button className="relative rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800">
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
                </button>
                <div className="h-8 w-px bg-zinc-200 dark:bg-zinc-800" />
                <button className="flex items-center gap-2 rounded-full p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                    <UserCircle className="h-8 w-8 text-zinc-400" />
                    <div className="text-left hidden md:block">
                        <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                            Admin MOA
                        </p>
                        <p className="text-xs text-zinc-500">Responsable Projet</p>
                    </div>
                </button>
            </div>
        </header>
    );
}
