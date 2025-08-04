import { createClient } from "@/lib/supabase/server";
import {
  MonthlyConsumption,
  DailyConsumptions as schema,
} from "@/lib/schema/usage";

import { DailyConsumptionChart } from "./chart.component";
import { calculateBillingPeriod } from "@/lib/utils";
import { lightFormat } from "date-fns";
import { DailyConsumptionTable } from "./table/data-table";

export default async function DailyDashboard({
  sein,
  year,
  month,
}: {
  sein: string;
  year: number;
  month: number;
}) {
  const { from, to } = calculateBillingPeriod({ month, year });

  const supabase = await createClient();
  const { data: monthly } = await supabase
    .from("monthly_consumption")
    .select("*")
    .eq("customer_sein", sein)
    .eq("year", year)
    .eq("month", month)
    .single();

  const result = MonthlyConsumption.safeParse(monthly);
  const monthly_consumption = result.success ? result.data : null;

  const { data } = await supabase
    .from("daily_consumption")
    .select("*")
    .eq("customer_sein", sein)
    .gte("date", lightFormat(from, "yyyy-MM-dd"))
    .lte("date", lightFormat(to, "yyyy-MM-dd"))
    .order("date", { ascending: true });

  const dataParsed = schema.safeParse(data);
  const rows = dataParsed.success ? dataParsed.data : [];

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <DailyConsumptionChart
        data={rows}
        from={from}
        to={to}
        total={monthly_consumption?.kwh_total}
      />
      <DailyConsumptionTable data={rows} />
    </div>
  );
}
