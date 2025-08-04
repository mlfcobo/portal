import { createClient } from "@/lib/supabase/server";
import { MonthlyConsumptions as schema } from "@/lib/schema/usage";
import { MonthlyMetricsCards } from "./metrics.component";
import { MonthlyConsumptionChart } from "./chart.component";
import { MonthlyConsumptionTable } from "./table/data-table";

export default async function MonthlyDashboard({ sein }: { sein: string }) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("monthly_consumption")
    .select("*")
    .eq("customer_sein", sein)
    .order("year", { ascending: true })
    .order("month", { ascending: true });

  const result = schema.safeParse(data);
  const rows = result.success ? result.data : [];

  if (rows.length == 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-base">
          No data to display yet. Please check back later.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <MonthlyMetricsCards data={rows} />
      <MonthlyConsumptionChart data={rows} />
      <MonthlyConsumptionTable data={rows} />
    </div>
  );
}
