import { addDays, addHours, subDays } from "date-fns";
import { calculators } from "./catalog";

export const demoStudent = {
  id: "demo-student",
  name: "Aarav Student",
  email: "student@msruas.edu.in",
  role: "STUDENT" as const,
  university: "MS Ramaiah University"
};

export const demoAdmin = {
  id: "demo-admin",
  name: "CalcLoop Admin",
  email: "admin@msruas.edu.in",
  role: "ADMIN" as const,
  university: "MS Ramaiah University"
};

export const demoInventory = calculators.flatMap((calculator) =>
  Array.from({ length: calculator.quantity }).map((_, index) => ({
    id: `${calculator.slug}-${index + 1}`,
    assetTag: `${calculator.assetPrefix}-${String(index + 1).padStart(3, "0")}`,
    calculatorId: calculator.slug,
    condition: index % 6 === 0 ? "GOOD" : index % 4 === 0 ? "NEW" : "EXCELLENT",
    isAvailable: index % 5 !== 0,
    campus: "MS Ramaiah University"
  }))
);

export const demoRentals = [
  {
    id: "rent-active-1",
    userId: demoStudent.id,
    calculator: calculators[0],
    status: "ACTIVE",
    unit: "daily",
    duration: 2,
    startAt: subDays(new Date(), 1),
    dueAt: addDays(new Date(), 1),
    baseAmount: 130,
    depositAmount: 500,
    lateFeeAmount: 0
  },
  {
    id: "rent-history-1",
    userId: demoStudent.id,
    calculator: calculators[1],
    status: "RETURNED",
    unit: "hourly",
    duration: 4,
    startAt: subDays(new Date(), 10),
    dueAt: addHours(subDays(new Date(), 10), 4),
    returnedAt: addHours(subDays(new Date(), 10), 3),
    baseAmount: 48,
    depositAmount: 450,
    lateFeeAmount: 0
  }
];

export const demoNotifications = [
  { id: "n1", type: "DUE_ALERT", title: "Return window tomorrow", body: "Your Casio fx-991CW is due at 5:00 PM tomorrow.", createdAt: new Date() },
  { id: "n2", type: "RESERVATION", title: "Reservation confirmed", body: "Pickup counter: MS Ramaiah University Library Desk.", createdAt: subDays(new Date(), 1) },
  { id: "n3", type: "PAYMENT", title: "Deposit held", body: "Your refundable deposit is secured through mock payments.", createdAt: subDays(new Date(), 2) }
];

export const revenueSeries = [
  { name: "Mon", revenue: 4200, rentals: 24 },
  { name: "Tue", revenue: 5100, rentals: 31 },
  { name: "Wed", revenue: 6800, rentals: 37 },
  { name: "Thu", revenue: 5900, rentals: 34 },
  { name: "Fri", revenue: 7600, rentals: 42 },
  { name: "Sat", revenue: 3900, rentals: 18 }
];
