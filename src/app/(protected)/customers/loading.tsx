import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <Sidebar collapsible="offcanvas" variant="inset" className="px-4">
        <SidebarHeader>
          {/* <CustomerSwitcher customers={parsedCustomers} sein={sein} /> */}
          <Skeleton className="h-[60px]" />
        </SidebarHeader>
        <SidebarContent>
          <div className="flex flex-col gap-2">
            <Skeleton className="h-[30px]" />
            <Skeleton className="h-[30px]" />
          </div>

          <div className="flex flex-col gap-2 mt-4">
            <Skeleton className="h-[15px] w-[100px]" />
            <Skeleton className="h-[30px]" />
            <Skeleton className="h-[30px]" />
          </div>

          <div className="mt-auto">
            <Skeleton className="h-[30px]" />
          </div>
        </SidebarContent>
        <SidebarFooter>
          <Skeleton className="h-[60px]" />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Skeleton className="ml-4 mt-4 h-[30px] w-[30px] rounded-full" />
        <main className="flex flex-1 flex-col">
          <div className="grid grid-cols-1 gap-4 p-4 md:gap-6 md:p-6 sm:grid-cols-3">
            <Skeleton className="w-full h-[200px]" />
            <Skeleton className="w-full h-[200px]" />
            <Skeleton className="w-full h-[200px]" />
          </div>
          <div className="px-4 lg:px-6">
            <Skeleton className="h-[300px] w-full" />
          </div>
          <div className="px-4 lg:px-6 mt-4">
            <Skeleton className="h-[400px] w-full" />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
