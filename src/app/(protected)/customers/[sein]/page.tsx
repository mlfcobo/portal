import MonthlyDashboard from "@/components/dashboard/monthly";

export default async function Page({
  params,
}: {
  params: Promise<{ sein: string }>;
}) {
  const { sein } = await params;
  await new Promise((resolve) => setTimeout(resolve, 3000)); // Simulate data fetching delay
  return (
    <div className="@container/main flex flex-1 flex-col gap-2 px-4 lg:px-6">
      <MonthlyDashboard sein={sein} />
    </div>
  );
}
