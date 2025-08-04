import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="flex flex-1 flex-col px-4 lg:px-6 gap-4 mt-4">
      <Skeleton className="w-full h-[300px]" />
      <div className="px-4 lg:px-6 mt-4">
        <Skeleton className="h-[400px] w-full" />
      </div>
    </main>
  );
}
