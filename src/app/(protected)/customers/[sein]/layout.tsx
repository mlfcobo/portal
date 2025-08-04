import { AppSidebar } from "@/components/navigation/app-sidebar";
import { cookies } from "next/headers";
import { SiteHeader } from "@/components/navigation/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { createClient } from "@/lib/supabase/server";
import { unauthorized } from "next/navigation";
import { Suspense } from "react";
import AppSidebarSkeleton from "@/components/skeleton/app-sidebar-skeleton";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ sein: string }>;
}) {
  const { sein } = await params;

  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: access } = await supabase
    .from("customer_access")
    .select("*")
    .eq("user_id", user?.id)
    .eq("customer_sein", sein)
    .maybeSingle();

  if (!access) {
    unauthorized();
  }

  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <Suspense fallback={<AppSidebarSkeleton />}>
        <AppSidebar sein={sein} />
      </Suspense>
      <SidebarInset>
        <SiteHeader sein={sein} />
        <main className="flex flex-1 flex-col">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
