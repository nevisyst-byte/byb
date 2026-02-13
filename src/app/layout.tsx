import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

// Utilisation de Manrope pour un look plus corporate/moderne comme suggéré
const manrope = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Project Control Tower",
  description: "Plateforme de pilotage de projets immobiliers MOA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <body className={`${manrope.className} h-full bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 antialiased`}>
        <div className="flex h-full">
          <Sidebar />
          <div className="flex flex-1 flex-col overflow-hidden">
            <TopBar />
            <main className="flex-1 overflow-y-auto bg-gray-50/50 p-6 dark:bg-zinc-900/50">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
