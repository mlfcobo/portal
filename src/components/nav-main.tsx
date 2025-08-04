"use client";

import { IconDashboard, IconListDetails } from "@tabler/icons-react";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function NavMain({ sein }: { sein: string }) {
  const items = [
    {
      title: "Dashboard",
      url: `/customers/${sein}`,
      icon: IconDashboard,
    },
    {
      title: "Report Files",
      url: `/customers/${sein}/reports`,
      icon: IconListDetails,
    },
  ];

  const pathname = usePathname();
  const isActive = (itemHref: string) => {
    return pathname === itemHref;
  };
  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                tooltip={item.title}
                className="cursor-pointer"
              >
                <Link
                  href={item.url}
                  className={cn(
                    isActive(item.url)
                      ? "text-primary"
                      : "text-muted-foreground",
                    "flex items-center gap-x-2.5 rounded-md text-sm font-medium transition"
                  )}
                >
                  {item.icon && <item.icon size={20} />}
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
