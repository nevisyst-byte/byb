"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea"; // Corrected path
import { Bot, Sparkles, FileText, Download } from "lucide-react";

export function MeetingGenerator() {
    const [notes, setNotes] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedReport, setGeneratedReport] = useState<string | null>(null);

    const handleGenerate = () => {
        if (!notes) return;
        setIsGenerating(true);
        // Simulate AI delay
        setTimeout(() => {
            setGeneratedReport(`# Compte-Rendu de Chantier N°12
Date : 12/02/2025
Lieu : Base vie chantier "Siège Alpha"

## 1. Avancement
- Gros Œuvre : Terminé à 100%.
- Menuiseries Extérieures : Pose des châssis R+1 en cours (Retard 2j).
- CVC : Démarrage des gaines R-1.

## 2. Décisions Actées
- Validation de l'échantillon de façade (Référence RAL 7016).
- Accord sur la modification de cloisonnement Zone Accueil (Avenant N°3 à établir).

## 3. Points Critiques / Risques
- **ALERTE** : Le lot Électricité n'a toujours pas fourni les plans d'exécution validés pour le R+2. Risque de blocage sous 1 semaine.
- Accès chantier : Le portail sud sera condamné lundi prochain pour livraison toupie.

## 4. Actions à suivre
| Action | Responsable | Délai |
|--------|-------------|-------|
| Fournir plans Elec R+2 | VoltSafe | 15/02 |
| Chiffrer Avenant Cloison | BatiSecond | 18/02 |
| Valider proto luminaire | Architecte | 14/02 |
`);
            setIsGenerating(false);
        }, 2000);
    };

    return (
        <div className="grid gap-6 lg:grid-cols-2 h-full">
            {/* Input Section */}
            <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5 text-zinc-500" />
                        Notes & Transcriptions
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col gap-4">
                    <p className="text-sm text-zinc-500">
                        Collez ici vos notes de réunion, transcripts audio ou points clés en vrac.
                        L'IA structurera automatiquement le compte-rendu.
                    </p>
                    <textarea
                        className="flex-1 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:focus-visible:ring-zinc-300 min-h-[300px]"
                        placeholder="- Chantier avancé sur le GO&#10;- Problème avec les plans élec du R+2&#10;- Validé la façade&#10;- A faire : relancer l'archi pour les luminaires"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                    />
                    <Button
                        onClick={handleGenerate}
                        disabled={!notes || isGenerating}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                        {isGenerating ? (
                            <>
                                <Sparkles className="mr-2 h-4 w-4 animate-spin" /> Génération en cours...
                            </>
                        ) : (
                            <>
                                <Bot className="mr-2 h-4 w-4" /> Générer le Compte-Rendu avec l'IA
                            </>
                        )}
                    </Button>
                </CardContent>
            </Card>

            {/* Output Section */}
            <Card className="flex flex-col bg-zinc-50/50 dark:bg-zinc-900/50 border-dashed">
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <span>Résultat Généré</span>
                        {generatedReport && (
                            <Button variant="outline" size="sm">
                                <Download className="mr-2 h-4 w-4" /> Export PDF
                            </Button>
                        )}
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                    {generatedReport ? (
                        <div className="prose prose-sm dark:prose-invert max-w-none bg-white dark:bg-zinc-950 p-6 rounded-md border min-h-full shadow-sm whitespace-pre-wrap">
                            {generatedReport}
                        </div>
                    ) : (
                        <div className="flex h-full flex-col items-center justify-center text-zinc-400">
                            <Bot className="h-12 w-12 mb-4 opacity-20" />
                            <p>Le compte-rendu structuré apparaîtra ici.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
