"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { usePathname } from "next/navigation";

const RootLoading = () => {
  const pathname = usePathname();

  const isRoot = pathname === "/";
  if (!isRoot) {
    return null;
  }

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 @lg:px-6 @xl:px-12 @2xl:px-20 @3xl:px-24 my-8 flex flex-col gap-8">
      <Skeleton className="h-[40px] w-full lg:max-w-sm" />
      <div className="grid grid-cols-1 gap-2 md:gap-4 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        <Skeleton className="w-full h-[200px]" />
        <Skeleton className="w-full h-[200px]" />
        <Skeleton className="w-full h-[200px]" />
      </div>
    </div>
  );
};

export default RootLoading;
