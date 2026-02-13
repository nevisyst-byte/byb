import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Folder, FileText, Download, Upload, Search } from "lucide-react";

const documents = [
    { name: "Permis de construire_V2.pdf", type: "Administratif", size: "4.5 Mo", date: "10/01/2025" },
    { name: "CCTP_Lot_04_CVC.pdf", type: "Technique", size: "2.1 Mo", date: "15/01/2025" },
    { name: "Plans_R+2_Elec_IndB.dwg", type: "Plans", size: "12.0 Mo", date: "02/02/2025" },
    { name: "Assurance_TRC_2025.pdf", type: "Administratif", size: "1.2 Mo", date: "05/01/2025" },
    { name: "CR_Reunion_08.pdf", type: "Compte-Rendu", size: "0.8 Mo", date: "12/02/2025" },
];

export default async function ProjectDocumentsPage({ params }: { params: { id: string } }) {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                        Gestion Documentaire
                    </h2>
                    <p className="text-zinc-500">
                        Centralisation des pièces graphiques et écrites.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
                        <input
                            type="search"
                            placeholder="Rechercher un document..."
                            className="h-9 w-64 rounded-md border border-zinc-200 bg-white pl-9 pr-4 text-sm outline-none focus:border-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                        />
                    </div>
                    <Button variant="outline">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-4">
                {/* Sidebar Tree View Placeholder */}
                <Card className="md:col-span-1 h-full">
                    <CardHeader>
                        <CardTitle className="text-sm">Arborescence</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                            <div className="flex items-center gap-2 font-medium text-blue-600"><Folder className="h-4 w-4" /> 00. Généralités</div>
                            <div className="flex items-center gap-2 pl-4"><Folder className="h-4 w-4 text-zinc-400" /> 01. Administratif</div>
                            <div className="flex items-center gap-2 pl-4"><Folder className="h-4 w-4 text-zinc-400" /> 02. Technique (CCTP)</div>
                            <div className="flex items-center gap-2 pl-4"><Folder className="h-4 w-4 text-zinc-400" /> 03. Plans</div>
                            <div className="flex items-center gap-2 pl-4"><Folder className="h-4 w-4 text-zinc-400" /> 04. Marchés</div>
                            <div className="flex items-center gap-2 pl-4"><Folder className="h-4 w-4 text-zinc-400" /> 05. Chantier</div>
                        </div>
                    </CardContent>
                </Card>

                {/* File List */}
                <Card className="md:col-span-3">
                    <CardHeader>
                        <CardTitle>Dossier : Récents</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {documents.map((doc, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-zinc-100 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 flex items-center justify-center rounded bg-blue-50 text-blue-600 dark:bg-blue-900/20">
                                            <FileText className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm text-zinc-900 dark:text-zinc-100">{doc.name}</p>
                                            <div className="flex items-center gap-2 text-xs text-zinc-500">
                                                <span>{doc.size}</span>
                                                <span>•</span>
                                                <span>{doc.date}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Badge variant="outline">{doc.type}</Badge>
                                        <Button variant="ghost" size="icon">
                                            <Download className="h-4 w-4 text-zinc-400" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
