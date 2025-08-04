import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { addDays, subMonths } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function toMonthName(month: number, short: boolean = false): string {
  const date = new Date(0);
  date.setUTCMonth(month - 1); // month is 1-indexed
  return date.toLocaleString("default", { month: short ? "short" : "long" });
}

export function calculateBillingPeriod({
  month,
  year,
}: {
  month: number;
  year: number;
}) {
  const to = new Date(year, month - 1, 25);
  const from = addDays(subMonths(to, 1), 1);

  return {
    from,
    to,
  };
}
