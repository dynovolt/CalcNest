import { existsSync, readFileSync } from "node:fs";

function loadEnvFile() {
  if (!existsSync(".env")) return;

  const env = readFileSync(".env", "utf8");
  for (const line of env.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separator = trimmed.indexOf("=");
    if (separator === -1) continue;

    const key = trimmed.slice(0, separator).trim();
    const rawValue = trimmed.slice(separator + 1).trim();
    const value = rawValue.replace(/^["']|["']$/g, "");
    process.env[key] ??= value;
  }
}

async function main() {
  loadEnvFile();
  if (process.env.DIRECT_URL) {
    process.env.DATABASE_URL = process.env.DIRECT_URL;
  }
  const { PrismaClient } = await import("@prisma/client");
  const { calculators } = await import("../lib/catalog");
  const prisma = new PrismaClient();

  console.log("Seeding CalcLoop data...");

  const admin = await prisma.user.upsert({
    where: { email: "admin@msruas.edu.in" },
    update: {},
    create: {
      name: "CalcLoop Admin",
      email: "admin@msruas.edu.in",
      role: "ADMIN",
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
      role: "STUDENT",
      studentId: "MSR-ENG-2042",
      university: "MS Ramaiah University",
      emailVerifiedAt: new Date()
    }
  });

  for (const item of calculators) {
    const { quantity, assetPrefix, ...calculatorData } = item;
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
      create: calculatorData
    });

    for (let index = 1; index <= quantity; index += 1) {
      await prisma.inventoryItem.upsert({
        where: { assetTag: `${assetPrefix}-${String(index).padStart(3, "0")}` },
        update: {},
        create: {
          assetTag: `${assetPrefix}-${String(index).padStart(3, "0")}`,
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

  const [userCount, calculatorCount, inventoryCount, notificationCount, analyticsCount] = await Promise.all([
    prisma.user.count(),
    prisma.calculator.count(),
    prisma.inventoryItem.count(),
    prisma.notification.count(),
    prisma.analyticsEvent.count()
  ]);

  console.log("Seed complete:");
  console.log(`- Users: ${userCount}`);
  console.log(`- Calculators: ${calculatorCount}`);
  console.log(`- Inventory items: ${inventoryCount}`);
  console.log(`- Notifications: ${notificationCount}`);
  console.log(`- Analytics events: ${analyticsCount}`);

  await prisma.$disconnect();
}

main()
  .catch(async (error) => {
    console.error(error);
    process.exit(1);
  });
