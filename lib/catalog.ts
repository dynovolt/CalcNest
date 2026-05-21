import type { CalculatorCategory } from "@prisma/client";

export type CatalogCalculator = {
  slug: string;
  name: string;
  brand: string;
  category: CalculatorCategory;
  heroImage: string;
  description: string;
  specifications: Record<string, string>;
  hourlyRate: number;
  dailyRate: number;
  weeklyRate: number;
  deposit: number;
  popularity: number;
  quantity: number;
  assetPrefix: string;
};

export const calculators: CatalogCalculator[] = [
  {
    slug: "casio-fx-991cw",
    name: "Casio fx-991CW ClassWiz",
    brand: "Casio",
    category: "SCIENTIFIC",
    heroImage: "https://images.unsplash.com/photo-1615559062854-d567375b42a2?auto=format&fit=crop&w=1200&q=80",
    description: "High-demand scientific calculator for first-year engineering, statistics, physics, and lab work.",
    specifications: { display: "High-resolution LCD", functions: "552", power: "Solar + battery", allowed: "Exam friendly" },
    hourlyRate: 15,
    dailyRate: 65,
    weeklyRate: 320,
    deposit: 500,
    popularity: 96,
    quantity: 18,
    assetPrefix: "MSR-CW"
  },
  {
    slug: "casio-fx-991es-plus",
    name: "Casio fx-991ES Plus",
    brand: "Casio",
    category: "SCIENTIFIC",
    heroImage: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=1200&q=80",
    description: "Reliable all-rounder for calculus, matrices, vectors, and quick exam revision sessions.",
    specifications: { display: "Natural textbook", functions: "417", power: "Solar + battery", weight: "95g" },
    hourlyRate: 12,
    dailyRate: 55,
    weeklyRate: 280,
    deposit: 450,
    popularity: 89,
    quantity: 22,
    assetPrefix: "MSR-ES"
  },
  {
    slug: "texas-ti-36x-pro",
    name: "Texas Instruments TI-36X Pro",
    brand: "Texas Instruments",
    category: "ENGINEERING",
    heroImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    description: "Engineering-focused model for advanced statistics, conversions, and numerical solvers.",
    specifications: { display: "MultiView", functions: "Advanced engineering", power: "Solar + battery", memory: "Persistent" },
    hourlyRate: 20,
    dailyRate: 90,
    weeklyRate: 440,
    deposit: 700,
    popularity: 84,
    quantity: 10,
    assetPrefix: "MSR-TI"
  },
  {
    slug: "hp-prime-g2",
    name: "HP Prime G2",
    brand: "HP",
    category: "ENGINEERING",
    heroImage: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80",
    description: "Premium graphing calculator for simulation, numerical analysis, and capstone projects.",
    specifications: { display: "Color touchscreen", cas: "Built-in CAS", connectivity: "USB", battery: "Rechargeable" },
    hourlyRate: 40,
    dailyRate: 180,
    weeklyRate: 850,
    deposit: 1800,
    popularity: 72,
    quantity: 6,
    assetPrefix: "MSR-HP"
  }
];
