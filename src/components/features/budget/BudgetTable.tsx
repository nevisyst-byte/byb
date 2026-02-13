import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"; // Need to create ui/table.tsx first, I'll inline standard table classes for now or create ui/table
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Actually, better to create ui/table separately for cleanliness, but for this file content let's use standard HTML with tailwind classes if I don't want to create another file.
// BUT the prompt asked for "clean" code. I should create ui/table.tsx if I can, but I'm in a tool call.
// I'll stick to standard Tailwind classes for table to avoid dependency on a file I haven't created.

const lots = [
    { id: "01", name: "Gros Œuvre", provider: "BatiConstruct", initial: 8500000, amendments: 50000, committed: 8550000, invoiced: 4200000, progress: 49, status: "En cours" },
    { id: "02", name: "Etanchéité", provider: "ToitPro", initial: 1200000, amendments: 0, committed: 1200000, invoiced: 600000, progress: 50, status: "En cours" },
    { id: "03", name: "Menuiseries Ext", provider: "GlassTech", initial: 2400000, amendments: 150000, committed: 2550000, invoiced: 200000, progress: 10, status: "Retard" },
    { id: "04", name: "CVC / Plomberie", provider: "ThermoSystem", initial: 3100000, amendments: 0, committed: 900000, invoiced: 0, progress: 5, status: "Démarrage" },
    { id: "05", name: "Electricité CFO/CFA", provider: "VoltSafe", initial: 2800000, amendments: 25000, committed: 2825000, invoiced: 150000, progress: 8, status: "En cours" },
];

export function BudgetTable() {
    return (
        <div className="rounded-md border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 col-span-4">
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
                <h3 className="text-lg font-semibold leading-none tracking-tight">Suivi Financier par Lot</h3>
            </div>
            <div className="relative w-full overflow-auto">
                <table className="w-full caption-bottom text-sm">
                    <thead className="[&_tr]:border-b">
                        <tr className="border-b transition-colors hover:bg-zinc-100/50 data-[state=selected]:bg-zinc-100 dark:hover:bg-zinc-800/50 dark:data-[state=selected]:bg-zinc-800">
                            <th className="h-12 px-4 text-left align-middle font-medium text-zinc-500 [&:has([role=checkbox])]:pr-0">Lot</th>
                            <th className="h-12 px-4 text-left align-middle font-medium text-zinc-500 [&:has([role=checkbox])]:pr-0">Entreprise</th>
                            <th className="h-12 px-4 text-right align-middle font-medium text-zinc-500 [&:has([role=checkbox])]:pr-0">Budget Initial</th>
                            <th className="h-12 px-4 text-right align-middle font-medium text-zinc-500 [&:has([role=checkbox])]:pr-0">Avenants</th>
                            <th className="h-12 px-4 text-right align-middle font-medium text-zinc-500 [&:has([role=checkbox])]:pr-0">Total Engagé</th>
                            <th className="h-12 px-4 text-right align-middle font-medium text-zinc-500 [&:has([role=checkbox])]:pr-0">Facturé</th>
                            <th className="h-12 px-4 text-center align-middle font-medium text-zinc-500 [&:has([role=checkbox])]:pr-0">%</th>
                            <th className="h-12 px-4 text-left align-middle font-medium text-zinc-500 [&:has([role=checkbox])]:pr-0">Statut</th>
                        </tr>
                    </thead>
                    <tbody className="[&_tr:last-child]:border-0">
                        {lots.map((lot) => (
                            <tr
                                key={lot.id}
                                className="border-b transition-colors hover:bg-zinc-100/50 data-[state=selected]:bg-zinc-100 dark:hover:bg-zinc-800/50 dark:data-[state=selected]:bg-zinc-800"
                            >
                                <td className="p-4 align-middle font-medium">{lot.id} - {lot.name}</td>
                                <td className="p-4 align-middle">{lot.provider}</td>
                                <td className="p-4 align-middle text-right">{lot.initial.toLocaleString()} €</td>
                                <td className="p-4 align-middle text-right text-amber-600">{lot.amendments > 0 ? `+${lot.amendments.toLocaleString()}` : "-"} €</td>
                                <td className="p-4 align-middle text-right font-medium">{lot.committed.toLocaleString()} €</td>
                                <td className="p-4 align-middle text-right text-zinc-500">{lot.invoiced.toLocaleString()} €</td>
                                <td className="p-4 align-middle text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <span className="w-8 text-right">{lot.progress}%</span>
                                        <div className="h-1.5 w-16 rounded-full bg-zinc-100 dark:bg-zinc-800">
                                            <div className="h-full rounded-full bg-blue-500" style={{ width: `${lot.progress}%` }} />
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4 align-middle">
                                    <Badge variant={lot.status === 'Retard' ? 'destructive' : lot.status === 'Démarrage' ? 'secondary' : 'default'}>
                                        {lot.status}
                                    </Badge>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
