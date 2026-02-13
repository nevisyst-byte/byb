import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, Send, Sparkles } from "lucide-react";

export function AIAssistant() {
    return (
        <Card className="flex h-full flex-col border-l border-zinc-200 shadow-none rounded-none border-y-0 border-r-0 dark:border-zinc-800">
            <CardHeader className="border-b px-4 py-3 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-blue-600" />
                    <CardTitle className="text-sm font-medium">Antigravity Agent</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-0">
                <div className="flex-1 space-y-4 overflow-y-auto p-4">
                    <div className="flex gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30">
                            <Bot className="h-5 w-5" />
                        </div>
                        <div className="rounded-lg bg-zinc-100 p-3 text-sm dark:bg-zinc-800">
                            <p>
                                Bonjour ! Je surveille vos projets. Je détecte une dérive potentielle sur le lot CVC du projet "Siège Alpha". Voulez-vous voir l'analyse ?
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                <Button variant="outline" size="sm" className="h-7 text-xs">
                                    <Sparkles className="mr-1 h-3 w-3 text-blue-500" />
                                    Analyser les risques
                                </Button>
                                <Button variant="outline" size="sm" className="h-7 text-xs">
                                    Voir le budget
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Fake user message for demo */}
                    <div className="flex gap-3 flex-row-reverse">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-zinc-600 dark:bg-zinc-700">
                            <span className="text-xs font-bold">MO</span>
                        </div>
                        <div className="rounded-lg bg-blue-600 p-3 text-sm text-white">
                            <p>Génère un mail de relance pour l'entreprise Elec.</p>
                        </div>
                    </div>

                </div>
                <div className="border-t p-4 dark:border-zinc-800">
                    <div className="flex items-center gap-2">
                        <input
                            className="flex-1 rounded-md border border-zinc-200 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-zinc-500 focus:border-blue-500 dark:border-zinc-800 dark:text-zinc-100"
                            placeholder="Posez une question..."
                        />
                        <Button size="icon" disabled>
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
