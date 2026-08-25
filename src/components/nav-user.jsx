"use client"

import * as React from "react"
import {
  IconCreditCard,
  IconDotsVertical,
  IconHelp,
  IconLogout,
  IconNotification,
  IconSettings2,
  IconSparklesFilled,
  IconUserCircle,
} from "@tabler/icons-react"
import { api } from "@/lib/api"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export function NavUser({
  user
}) {
  const { isMobile } = useSidebar()
  const [logoutDialogOpen, setLogoutDialogOpen] = React.useState(false)

  const handleLogout = () => {
    api.logout()
  }

  return (
    <>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenu>
            <SidebarMenuItem className="flex flex-col gap-2">
              <SidebarMenuButton tooltip="Logout" className="hover:!bg-[#FCD108] hover:!text-black dark:hover:!text-black [&_svg]:hover:!text-black dark:hover:[&_svg]:!text-black">
                <IconSettings2 className="text-black dark:text-white text-[30px]" />
                <span className="text-[16px] font-[400]">Sozlamalar</span>
              </SidebarMenuButton>
              <SidebarMenuButton tooltip="Logout" className="hover:!bg-[#FCD108] hover:!text-black dark:hover:!text-black [&_svg]:hover:!text-black dark:hover:[&_svg]:!text-black">
                <IconSparklesFilled className="text-black dark:text-white text-[30px]" />
                <span className="text-[16px] font-[400]"> AI Yordam</span>
              </SidebarMenuButton>
              <SidebarMenuButton 
                className="hover:!bg-[#FCD108] hover:!text-black dark:hover:!text-black [&_svg]:hover:!text-black dark:hover:[&_svg]:!text-black"
                tooltip="Logout"
                onClick={() => setLogoutDialogOpen(true)}
              >
                <IconLogout className="text-black dark:text-white text-[30px]" />
                <span className="text-[16px] font-[400]">Chiqish</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarMenuItem>
      </SidebarMenu>

      {/* Logout Confirmation Dialog */}
      <AlertDialog open={logoutDialogOpen} onOpenChange={setLogoutDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Tizimdan chiqish</AlertDialogTitle>
            <AlertDialogDescription>
              Siz rostdan ham tizimdan chiqmoqchimisiz? Bu amalni qaytarib bo'lmaydi.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setLogoutDialogOpen(false)}>
              Bekor qilish
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleLogout}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              Chiqish
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
