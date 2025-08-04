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

export const getBaseUrl = () => {
  if (typeof window !== "undefined") return ""; // browser should use relative url
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`; // SSR should use vercel url
  return `http://localhost:3000`; // dev SSR should use localhost
};
