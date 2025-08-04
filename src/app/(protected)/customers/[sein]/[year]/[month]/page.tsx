import DailyDashboard from "@/components/dashboard/daily";

export default async function Page({
  params,
}: {
  params: Promise<{ sein: string; year: number; month: number }>;
}) {
  const { sein, year, month } = await params;
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return (
    <div className="@container/main flex flex-1 flex-col gap-2 px-4 lg:px-6">
      <DailyDashboard sein={sein} year={year} month={month} />
    </div>
  );
}
