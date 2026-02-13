import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Hammer } from "lucide-react";

export function ModulePlaceholder({ title }: { title: string }) {
    return (
        <div className="flex h-[calc(100vh-8rem)] items-center justify-center">
            <Card className="w-full max-w-md bg-zinc-50/50 dark:bg-zinc-900/50 border-dashed">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/20">
                        <Hammer className="h-6 w-6" />
                    </div>
                    <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-sm text-zinc-500">
                    Ce module est en cours de développement. Les fonctionnalités seront bientôt disponibles.
                </CardContent>
            </Card>
        </div>
    );
}
