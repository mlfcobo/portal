import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Customers } from "@/lib/schema/customer";
import { CustomerSwitcher } from "./customer-switcher";
import { NavShortcuts } from "./nav-shortcuts";
import { createClient } from "@/lib/supabase/server";

export async function AppSidebar({ sein }: { sein: string }) {
  const supabase = await createClient();

  const { data } = await supabase
    .from("customer_access")
    .select(`customer:customer!inner(*)`);

  const customers = data?.map((access) => access.customer);
  const result = Customers.safeParse(customers);
  const parsedCustomers = result.success ? result.data : [];

  return (
    <Sidebar collapsible="offcanvas" variant="inset">
      <SidebarHeader>
        <CustomerSwitcher customers={parsedCustomers} sein={sein} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain sein={sein} />
        <NavShortcuts />
        <NavSecondary />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
