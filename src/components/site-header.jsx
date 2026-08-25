'use client'

import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { usePathname } from "next/navigation"
import { InputGroup, InputGroupAddon } from "./ui/input-group"
import { InputGroupInput } from "./ui/input-group"
import { Search } from "lucide-react"
import { Button } from "./ui/button"
import { IconBell } from "@tabler/icons-react"

export function SiteHeader() {
  const pathname = usePathname()
  const title = pathname.split("/").pop().toUpperCase()
  return (
    <header
      className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-3" />
        <Separator orientation="vertical" className="mx-2 data-[orientation=vertical]:h-6" />
        <h1 className="text-[22px] font-[500] text-foreground">{title}</h1>
        <div className="ml-auto flex items-center gap-1">
          <InputGroup className="max-w-xs searchInpGroup">
            <InputGroupInput placeholder="Qidiruv..." className={'searchInp text-black dark:text-white'} />
            <InputGroupAddon>
              <Search className="text-[#90A1B9] text-[600]" />
            </InputGroupAddon>
          </InputGroup>
          <Button variant="ghost"
            size="sm"
            className="hidden sm:flex">
            <IconBell className="text-[#1D293D] dark:text-white text-[600]" />
          </Button>
          <ThemeToggle />
          <Separator orientation="vertical" className="mx-2 data-[orientation=vertical]:h-6" />
          <Button variant="ghost"
            size="sm"
            className="text-[13px] font-[500] gap-5 hidden sm:flex">
              Admin ismi
            <img src="https://pbs.twimg.com/profile_images/1930626189435273216/mk7epwpo.jpg" className="w-[30px] h-[30px] rounded-full" alt="" />
          </Button>
        </div>
      </div>
    </header>
  );
}
