"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  House,
  Inbox,
  LogIn,
  Mail,
  Search,
  Settings,
  UserRoundPlus,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const navigation = [
  { title: "Home", href: "/", icon: House },
  { title: "Register", href: "/auth/register", icon: UserRoundPlus },
  { title: "Login", href: "/auth/login", icon: LogIn },
  { title: "Inbox", href: "/inbox", icon: Inbox },
  { title: "Calendar", href: "/calendar", icon: CalendarDays },
  { title: "Email", href: "/email", icon: Mail },
  { title: "Search", href: "/search", icon: Search },
  { title: "Settings", href: "/settings", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="px-4 pb-1 pt-4">
        <p className="text-xs font-medium text-sidebar-foreground/75">
          Applications
        </p>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="px-2 pt-1">
          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={isActive}
                      tooltip={item.title}
                    >
                      <Icon aria-hidden="true" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
