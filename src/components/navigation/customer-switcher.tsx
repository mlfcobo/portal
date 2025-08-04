"use client";
import * as React from "react";
import { ChevronsUpDown, Plus } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  IconAxe,
  IconBuildingCottage,
  IconBuildingFactory,
  IconBuildings,
  IconPlant,
} from "@tabler/icons-react";
import { TypeCustomer } from "@/lib/schema/customer";
import { useRouter } from "next/navigation";

const BusinessIcons = {
  Processing: IconBuildingFactory,
  Mall: IconBuildings,
  Mining: IconAxe,
  "Agricultural Farm": IconPlant,
  "Prawn Farm": IconBuildingCottage,
};

export const CustomerSwitcher = ({
  customers,
  sein,
}: {
  customers: TypeCustomer[];
  sein: string;
}) => {
  const router = useRouter();
  const { isMobile } = useSidebar();

  const activeCustomer = customers.find((c) => c.sein === sein)!;
  const Icon =
    BusinessIcons[
      activeCustomer.business_category as keyof typeof BusinessIcons
    ] ?? Plus;

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-sm">
                <Icon className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">
                  {activeCustomer.short_name}
                </span>
                <span className="truncate text-xs">
                  {activeCustomer.market_category}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-muted-foreground text-xs">
              Customers
            </DropdownMenuLabel>
            {customers.map((customer) => (
              <DropdownMenuItem
                key={customer.id}
                onClick={() => router.push(`/customers/${customer.sein}`)}
                className="gap-2 p-2"
              >
                <div className="flex size-6 items-center justify-center rounded-md border">
                  {React.createElement(
                    BusinessIcons[
                      customer.business_category as keyof typeof BusinessIcons
                    ] || Plus,
                    { className: "size-3.5 shrink-0" }
                  )}
                </div>
                {customer.short_name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};
