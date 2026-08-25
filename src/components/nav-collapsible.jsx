"use client"

import * as React from "react"
import { IconChevronRight } from "@tabler/icons-react"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"
export function NavCollapsible({
  items
}) {
  const [openItem, setOpenItem] = React.useState(
    items.find(item => item.isActive)?.title || null
  )

  const toggleItem = (title) => {
    setOpenItem((prev) =>
      prev === title ? null : title
    )
  }

  const pathname = usePathname()

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => {
            const isOpen = openItem === item.title
            const hasItems = item.items && item.items.length > 0
            return (
              <SidebarMenuItem key={item.title}
                className={cn(
                  "data-[state=open]:bg-[#F3F3F3] rounded-[5px] dark:data-[state=open]:bg-[#1D293D]",
                  hasItems ? "data-[state=open]:bg-[#F3F3F3] dark:data-[state=open]:bg-[#1D293D]" : "data-[state=open]:bg-transparent dark:data-[state=open]:bg-[#1D293D]"
                )}
                data-state={isOpen ? "open" : "closed"}
              >
                {hasItems ? (
                  <>
                    <SidebarMenuButton
                      tooltip={item.title}
                      onClick={() => toggleItem(item.title)}
                      className="data-[state=open]:bg-[#F3F3F3] dark:data-[state=open]:bg-[#1D293D]"
                      data-state={isOpen ? "open" : "closed"}
                    >
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                      <IconChevronRight
                        className={cn(
                          "ml-auto transition-transform duration-200",
                          isOpen && "rotate-90"
                        )}
                      />
                    </SidebarMenuButton>
                    {isOpen && (
                      <SidebarMenuSub
                        className="data-[state=open]:bg-[#F3F3F3] rounded-[5px] dark:data-[state=open]:bg-[#1D293D]"
                        data-state={isOpen ? "open" : "closed"}
                      >
                        {item.items.map((subItem) => (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton asChild>
                              <Link href={subItem.route} className={`py-5 px-4 !rounded-[5px] ${pathname === subItem.route ? "bg-[#FCD108] !text-black dark:[&_svg]:!text-black" : ""} hover:!bg-[#FCD108] hover:!text-black dark:hover:!text-black [&_svg]:hover:!text-black dark:hover:[&_svg]:!text-black`}>
                                {subItem.icon && <subItem.icon />}
                                <span>{subItem.title}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    )}
                  </>
                ) : (
                  <SidebarMenuButton tooltip={item.title} asChild >
                    <Link href={item.route} className={`py-5 px-4 !rounded-[5px] ${pathname === item.route ? "bg-[#FCD108] !text-black" : ""} hover:!bg-[#FCD108] dark:hover:text-black`}>
                      {item.icon && <item.icon className="hover:text-black"/>}
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                )}
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
