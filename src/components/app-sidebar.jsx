"use client"

import * as React from "react"
import {
  IconBox,
  IconBuildingWarehouse,
  IconCash,
  IconCategory,
  IconLayoutDashboardFilled,
  IconPackageImport,
  IconShoppingCart,
  IconUser,
  IconUserCog,
  IconUsers,
  IconUsersGroup,
} from "@tabler/icons-react"


import { NavUser } from "@/components/nav-user"
import { NavCollapsible } from "@/components/nav-collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navClouds: [
    {
      title: "Dashboard",
      url: "#",
      icon: IconLayoutDashboardFilled,
      route: "/dashboard",
    },
    {
      title: "Foydalanuvchilar",
      icon: IconUser,
      isActive: true,
      url: "#",
      items: [
        {
          title: "Ishchilar",
          url: "#",
          icon: IconUsers,
          route: "/users",
        },
        {
          title: "Mijozlar",
          url: "#",
          icon: IconUsersGroup,
          route: "/customers",
        },
        {
          title: "Rollar",
          url: "#",
          icon: IconUserCog,
          route: "/roles",
        },
      ],
    },
    {
      title: "Mahsulotlar",
      icon: IconBox,
      url: "#",
      items: [
        {
          title: "Tovarlar",
          url: "#",
          icon: IconPackageImport,
          route: "/products",
        },
        {
          title: "Kategoriya",
          url: "#",
          icon: IconCategory,
          route: "/categories",
        },
        {
          title: "Birliklar",
          url: "#",
          icon: IconBox,
          route: "/units",
        },
      ],
    },
    {
      title: "Sotuv",
      url: "#",
      icon: IconShoppingCart,
      route: "/sales",
    },
    {
      title: "To'lov",
      url: "#",
      icon: IconCash,
      route: "/payments",
    },
    {
      title: "Ombor",
      url: "#",
      icon: IconBuildingWarehouse,
      route: "/warehouse",
    },

  ],
}

export function AppSidebar({
  ...props
}) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="data-[slot=sidebar-menu-button]:!p-1.5 h-[80px]">
              <a href="#" className="flex items-center gap-2">
                <img src="/images/logo2.png" alt="logo" width={50} height={50} />
                <span className="text-[24px] text-foreground font-black">ID GROUP</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavCollapsible items={data.navClouds} />
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter className="p-4">
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
