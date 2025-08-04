import z from "zod";

export const MonthlyConsumption = z.object({
  id: z.number(),
  customer_sein: z.string(),
  created_at: z.coerce.date(),
  year: z.number(),
  month: z.number(),
  kwh_total: z.number(),
  kvarh_total: z.number(),
});

export const MonthlyConsumptions = z.array(MonthlyConsumption);

export type TypeMonthlyConsumption = z.infer<typeof MonthlyConsumption>;

export const DailyConsumption = z.object({
  id: z.number(),
  created_at: z.coerce.date(),
  customer_sein: z.string(),
  date: z.string(),
  kwh_total: z.number(),
  kvarh_total: z.number(),
  missing: z.number(),
  incorrect: z.number(),
  duplicate: z.number(),
  outage: z.number(),
  logs: z.array(z.string()),
});

export const DailyConsumptions = z.array(DailyConsumption);

export type TypeDailyConsumption = z.infer<typeof DailyConsumption>;
