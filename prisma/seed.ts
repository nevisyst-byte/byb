import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Seeding database...')

    // Nettoyage
    await prisma.risk.deleteMany()
    await prisma.document.deleteMany()
    await prisma.meeting.deleteMany()
    await prisma.budgetLine.deleteMany()
    await prisma.project.deleteMany()

    // Projet 1 : Siège Social Alpha
    const project1 = await prisma.project.create({
        data: {
            name: "Siège Social Alpha",
            typology: "Tertiaire / IGH",
            location: "Paris La Défense",
            status: "Travaux",
            progress: 32,
            budgetTotal: 24500000,
            deliveryDate: "Oct 2026",
            risks: {
                create: [
                    { description: "Retard approvisionnement menuiserie", impact: "Élevé", probability: "Moyenne" },
                    { description: "Dépassement budget CVC", impact: "Moyen", probability: "Faible" }
                ]
            },
            documents: {
                create: [
                    { name: "Permis de construire_V2.pdf", type: "Administratif", size: "4.5 Mo", uploadDate: "10/01/2025" },
                    { name: "CCTP_Lot_04_CVC.pdf", type: "Technique", size: "2.1 Mo", uploadDate: "15/01/2025" }
                ]
            },
            budgetLines: {
                create: [
                    { lot: "01 - Gros Œuvre", provider: "BatiConstruct", initialAmount: 8500000, amendments: 150000, committed: 8650000, invoiced: 4200000, progress: 45, status: "En cours" },
                    { lot: "04 - CVC / Plomberie", provider: "AirFlow Systems", initialAmount: 3200000, amendments: 0, committed: 3200000, invoiced: 800000, progress: 25, status: "En cours" },
                    { lot: "05 - Électricité CFO/CFA", provider: "VoltSafe Tech", initialAmount: 2800000, amendments: 50000, committed: 2000000, invoiced: 200000, progress: 10, status: "Démarrage" }
                ]
            }
        }
    })

    // Projet 2 : Logistique Beta
    await prisma.project.create({
        data: {
            name: "Logistique Beta",
            typology: "Industriel / ICPE",
            location: "Lyon St-Exupéry",
            status: "APD",
            progress: 15,
            budgetTotal: 12800000,
            deliveryDate: "Juin 2027"
        }
    })

    // Projet 3 : Campus Innovation
    await prisma.project.create({
        data: {
            name: "Campus Innovation",
            typology: "ERP / Enseignement",
            location: "Saclay",
            status: "Esquisse",
            progress: 5,
            budgetTotal: 45000000,
            deliveryDate: "Sept 2028"
        }
    })

    console.log('Seeding finished.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
