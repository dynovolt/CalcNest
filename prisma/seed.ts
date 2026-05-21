import { PrismaClient, Role } from "@prisma/client";
import { calculators } from "../lib/catalog";

const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: "admin@msruas.edu.in" },
    update: {},
    create: {
      name: "CalcLoop Admin",
      email: "admin@msruas.edu.in",
      role: Role.ADMIN,
      university: "MS Ramaiah University",
      emailVerifiedAt: new Date()
    }
  });

  const student = await prisma.user.upsert({
    where: { email: "student@msruas.edu.in" },
    update: {},
    create: {
      name: "Aarav Student",
      email: "student@msruas.edu.in",
      role: Role.STUDENT,
      studentId: "MSR-ENG-2042",
      university: "MS Ramaiah University",
      emailVerifiedAt: new Date()
    }
  });

  for (const item of calculators) {
    const calculator = await prisma.calculator.upsert({
      where: { slug: item.slug },
      update: {
        name: item.name,
        brand: item.brand,
        category: item.category,
        heroImage: item.heroImage,
        description: item.description,
        specifications: item.specifications,
        hourlyRate: item.hourlyRate,
        dailyRate: item.dailyRate,
        weeklyRate: item.weeklyRate,
        deposit: item.deposit,
        popularity: item.popularity
      },
      create: item
    });

    for (let index = 1; index <= item.quantity; index += 1) {
      await prisma.inventoryItem.upsert({
        where: { assetTag: `${item.assetPrefix}-${String(index).padStart(3, "0")}` },
        update: {},
        create: {
          assetTag: `${item.assetPrefix}-${String(index).padStart(3, "0")}`,
          calculatorId: calculator.id,
          condition: index % 6 === 0 ? "GOOD" : index % 4 === 0 ? "NEW" : "EXCELLENT",
          isAvailable: index % 5 !== 0,
          campus: "MS Ramaiah University",
          lastServiced: new Date()
        }
      });
    }
  }

  await prisma.notification.createMany({
    data: [
      {
        userId: student.id,
        type: "RESERVATION",
        title: "Welcome to CalcLoop",
        body: "Your MS Ramaiah University calculator rental profile is ready."
      },
      {
        userId: admin.id,
        type: "SYSTEM",
        title: "Inventory seeded",
        body: "Sample calculator inventory and demo users are available."
      }
    ],
    skipDuplicates: true
  });

  await prisma.analyticsEvent.createMany({
    data: [
      { name: "rental_created", value: 44, metadata: { campus: "MS Ramaiah University" } },
      { name: "calculator_view", value: 282, metadata: { campus: "MS Ramaiah University" } },
      { name: "late_return", value: 5, metadata: { campus: "MS Ramaiah University" } }
    ]
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
