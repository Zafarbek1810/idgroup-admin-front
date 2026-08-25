"use client"

import * as React from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { DataTable } from "@/components/data-table"
import { SiteHeader } from "@/components/site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  IconPencil,
  IconTrash,
  IconUsers,
  IconUserPlus,
  IconBuilding,
  IconUser,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react"
import { api } from "@/lib/api"
import { toast } from "sonner"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group"
import { Search, UserPlus } from "lucide-react"
import { AddCustomerForm } from "@/components/add-customer-form"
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

const TYPE_LABELS = {
  user: "Oddiy mijoz",
  permanent: "Doimiy mijoz",
  company: "Tashkilot",
  wholesale: "Ulgurji mijoz",
}

function formatBalance(value) {
  if (value == null || value === "") return "—"
  const n = Number(value)
  if (!Number.isFinite(n)) return String(value)
  return n.toLocaleString("uz-UZ") + " so'm"
}

export default function Page() {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [editCustomer, setEditCustomer] = React.useState(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false)
  const [customerToDelete, setCustomerToDelete] = React.useState(null)
  const [customers, setCustomers] = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [pagination, setPagination] = React.useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  })
  const [typeFilter, setTypeFilter] = React.useState("all")
  const [searchQuery, setSearchQuery] = React.useState("")

  const filteredCustomers = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return customers.filter((c) => {
      if (typeFilter !== "all" && c.type !== typeFilter) {
        return false
      }
      if (!q) return true
      const fullName = `${c.username || ""} ${c.surname || ""}`.toLowerCase()
      const phone = String(c.phone || "")
      return fullName.includes(q) || phone.includes(q)
    })
  }, [customers, typeFilter, searchQuery])

  const fetchCustomers = React.useCallback(async (page = 1, limit = 10) => {
    try {
      setLoading(true)
      const response = await api.getCustomers(page, limit)
      if (response && response.data) {
        setCustomers(response.data)
        if (response.meta) {
          setPagination({
            page: response.meta.page,
            limit: response.meta.limit,
            total: response.meta.total,
            totalPages: response.meta.totalPages,
          })
        }
      }
    } catch (error) {
      toast.error(error.message || "Mijozlarni yuklashda xatolik yuz berdi")
      console.error("Error fetching customers:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    fetchCustomers(pagination.page, pagination.limit)
  }, [pagination.page, pagination.limit, fetchCustomers])

  const handleEditClick = (customer) => {
    setEditCustomer(customer)
    setIsDialogOpen(true)
  }

  const handleAddClick = () => {
    setEditCustomer(null)
    setIsDialogOpen(true)
  }

  const handleDialogClose = (open) => {
    setIsDialogOpen(open)
    if (!open) {
      setEditCustomer(null)
    }
  }

  const handleSuccess = () => {
    fetchCustomers(pagination.page, pagination.limit)
  }

  const handleDeleteClick = (customer) => {
    setCustomerToDelete(customer)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!customerToDelete) return
    try {
      await api.deleteCustomer(customerToDelete.id)
      toast.success("Mijoz o'chirildi")
      setDeleteDialogOpen(false)
      setCustomerToDelete(null)
      fetchCustomers(pagination.page, pagination.limit)
    } catch (error) {
      toast.error(error.message || "O'chirishda xatolik")
    }
  }

  const columns = [
    {
      id: "select",
      header: ({ table }) => (
        <div className="flex items-center justify-center">
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all"
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center justify-center">
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "name",
      header: "Ism familiya",
      cell: ({ row }) => {
        const fullName =
          `${row.original.username || ""} ${row.original.surname || ""}`.trim()
        return (
          <span className="text-[14px] font-[500] text-[#181D27] dark:text-white">
            {fullName || "Noma'lum"}
          </span>
        )
      },
      enableHiding: false,
    },
    {
      accessorKey: "phone",
      header: "Telefon",
      cell: ({ row }) => row.original.phone ?? "—",
    },
    {
      accessorKey: "balance",
      header: "Balans",
      cell: ({ row }) => formatBalance(row.original.balance),
    },
    {
      accessorKey: "type",
      header: "Tur",
      cell: ({ row }) => {
        const t = row.original.type
        const label = TYPE_LABELS[t] || t || "Noma'lum"
        return (
          <Badge
            variant="outline"
            className="text-muted-foreground px-1.5 rounded-[6px]"
          >
            <div className="w-[6px] h-[6px] rounded-full bg-[#17B26A]" />
            {label}
          </Badge>
        )
      },
    },
    {
      accessorKey: "createdAt",
      header: "Vaqt",
      cell: ({ row }) => {
        if (!row.original.createdAt) return "—"
        const date = new Date(row.original.createdAt)
        const day = String(date.getDate()).padStart(2, "0")
        const month = String(date.getMonth() + 1).padStart(2, "0")
        const year = date.getFullYear()
        return `${day}.${month}.${year}`
      },
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEditClick(row.original)}
          >
            <IconPencil />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row.original)}
          >
            <IconTrash />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <SidebarProvider
      style={{
        "--sidebar-width": "calc(var(--spacing) * 72)",
        "--header-height": "calc(var(--spacing) * 12)",
      }}
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col p-4">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                <div
                  style={{ boxShadow: "0px 0px 5px 0px #FCD108" }}
                  className="bg-[#FCD1081A] h-[130px] border border-[#FCD108] rounded-lg p-4 flex items-center gap-4"
                >
                  <IconUsers className="w-[80px] h-[80px] text-[#FCD108]" />
                  <div className="flex flex-col">
                    <span className="text-[20px] font-[600] text-[#62748E] dark:text-white">
                      Jami mijozlar
                    </span>
                    <span className="text-[40px] font-[800] text-[#1D293D] dark:text-white text-center">
                      {pagination.total || "—"}
                    </span>
                  </div>
                </div>

                <div
                  style={{ boxShadow: "0px 0px 5px 0px #FCD108" }}
                  className="bg-[#FCD1081A] h-[130px] border border-[#FCD108] rounded-lg p-4 flex items-center gap-4"
                >
                  <IconUserPlus className="w-[80px] h-[80px] text-[#FCD108]" />
                  <div className="flex flex-col">
                    <span className="text-[20px] font-[600] text-[#62748E] dark:text-white">
                      Bugun qo'shilganlar
                    </span>
                    <span className="text-[40px] font-[800] text-[#1D293D] dark:text-white text-center">
                      —
                    </span>
                  </div>
                </div>

                <div
                  style={{ boxShadow: "0px 0px 5px 0px #FCD108" }}
                  className="bg-[#FCD1081A] h-[130px] border border-[#FCD108] rounded-lg p-4 flex items-center gap-4"
                >
                  <IconBuilding className="w-[80px] h-[80px] text-[#FCD108]" />
                  <div className="flex flex-col">
                    <span className="text-[20px] font-[600] text-[#62748E] dark:text-white">
                      Tashkilotlar
                    </span>
                    <span className="text-[40px] font-[800] text-[#1D293D] dark:text-white text-center">
                      —
                    </span>
                  </div>
                </div>

                <div
                  style={{ boxShadow: "0px 0px 5px 0px #FCD108" }}
                  className="bg-[#FCD1081A] h-[130px] border border-[#FCD108] rounded-lg p-4 flex items-center gap-4"
                >
                  <IconUser className="w-[80px] h-[80px] text-[#FCD108]" />
                  <div className="flex flex-col">
                    <span className="text-[20px] font-[600] text-[#62748E] dark:text-white">
                      Jismoniy shaxslar
                    </span>
                    <span className="text-[40px] font-[800] text-[#1D293D] dark:text-white text-center">
                      —
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 rounded-[10px]"
              style={{ boxShadow: "0px 0px 5px 0px #00000040" }}
            >
              <div className="filter ">
                <div className="top px-4 mb-[16px]">
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink href="#">Bosh sahifa</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbPage>Mijozlar</BreadcrumbPage>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbPage>Ro'yxat</BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                </div>
                <div className="bottom px-4 flex justify-between items-center flex-wrap gap-2">
                  <h3 className="text-[24px] font-[400] text-[#000000] dark:text-[#FFFFFF]">
                    Mijozlar ro'yxati
                  </h3>
                  <div className="flex items-center gap-2">
                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                      <SelectTrigger className="w-full w-48 rounded-lg">
                        <SelectValue placeholder="Tur" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Barcha turlar</SelectItem>
                        <SelectItem value="user">Oddiy mijoz</SelectItem>
                        <SelectItem value="permanent">Doimiy mijoz</SelectItem>
                        <SelectItem value="company">Tashkilot</SelectItem>
                        <SelectItem value="wholesale">Ulgurji mijoz</SelectItem>
                      </SelectContent>
                    </Select>
                    <InputGroup className="max-w-48 searchInpGroup">
                      <InputGroupInput
                        placeholder="Qidiruv..."
                        className="searchInp"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <InputGroupAddon>
                        <Search className="text-[#90A1B9] text-[600]" />
                      </InputGroupAddon>
                    </InputGroup>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex items-center gap-2 bg-[#FCD108] text-[#000000] font-[300]"
                      onClick={handleAddClick}
                    >
                      <UserPlus className="text-[#1D293D] text-[100]" /> Mijoz
                      qo'shish
                    </Button>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <span className="text-[14px] text-[#535862]">
                    Yuklanmoqda...
                  </span>
                </div>
              ) : (
                <>
                  <DataTable
                    data={filteredCustomers}
                    columns={columns}
                    serverPagination
                  />
                  {pagination.totalPages > 1 && (
                    <div className="flex items-center justify-center px-4 py-4">
                      <div className="flex w-full items-center gap-8 lg:w-fit">
                        <div className="ml-auto flex items-center justify-center gap-2 lg:ml-0">
                          <Button
                            variant="outline"
                            className="size-8 rounded-[4px]"
                            size="icon"
                            onClick={() =>
                              setPagination((prev) => ({
                                ...prev,
                                page: Math.max(1, prev.page - 1),
                              }))
                            }
                            disabled={pagination.page === 1}
                          >
                            <span className="sr-only">Oldingi sahifa</span>
                            <IconChevronLeft
                              className={
                                pagination.page === 1
                                  ? "text-gray-400"
                                  : "text-black"
                              }
                            />
                          </Button>

                          {(() => {
                            const currentPage = pagination.page
                            const totalPages = pagination.totalPages
                            const pages = []

                            if (totalPages <= 7) {
                              for (let i = 1; i <= totalPages; i++) {
                                pages.push(i)
                              }
                            } else {
                              pages.push(1)
                              if (currentPage <= 3) {
                                for (let i = 2; i <= 4; i++) {
                                  pages.push(i)
                                }
                                pages.push("ellipsis")
                                pages.push(totalPages)
                              } else if (currentPage >= totalPages - 2) {
                                pages.push("ellipsis")
                                for (
                                  let i = totalPages - 3;
                                  i <= totalPages;
                                  i++
                                ) {
                                  pages.push(i)
                                }
                              } else {
                                pages.push("ellipsis")
                                for (
                                  let i = currentPage - 1;
                                  i <= currentPage + 1;
                                  i++
                                ) {
                                  pages.push(i)
                                }
                                pages.push("ellipsis")
                                pages.push(totalPages)
                              }
                            }

                            return pages.map((page, index) => {
                              if (page === "ellipsis") {
                                return (
                                  <span
                                    key={`ellipsis-${index}`}
                                    className="px-2 text-gray-500"
                                  >
                                    ...
                                  </span>
                                )
                              }
                              const isActive = page === currentPage
                              return (
                                <Button
                                  key={page}
                                  variant="outline"
                                  className={`size-8 rounded-[4px] ${
                                    isActive
                                      ? "border-[#FCD108] text-[#FCD108] bg-transparent"
                                      : "border-gray-300 text-black bg-white hover:bg-gray-50"
                                  }`}
                                  size="icon"
                                  onClick={() =>
                                    setPagination((prev) => ({
                                      ...prev,
                                      page,
                                    }))
                                  }
                                >
                                  <span className="text-sm font-medium">
                                    {page}
                                  </span>
                                </Button>
                              )
                            })
                          })()}

                          <Button
                            variant="outline"
                            className="size-8 rounded-[4px]"
                            size="icon"
                            onClick={() =>
                              setPagination((prev) => ({
                                ...prev,
                                page: Math.min(
                                  prev.totalPages,
                                  prev.page + 1
                                ),
                              }))
                            }
                            disabled={
                              pagination.page === pagination.totalPages
                            }
                          >
                            <span className="sr-only">Keyingi sahifa</span>
                            <IconChevronRight
                              className={
                                pagination.page === pagination.totalPages
                                  ? "text-gray-400"
                                  : "text-black"
                              }
                            />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </SidebarInset>

      <AddCustomerForm
        open={isDialogOpen}
        onOpenChange={handleDialogClose}
        editCustomer={editCustomer}
        onSuccess={handleSuccess}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Mijozni o'chirish</AlertDialogTitle>
            <AlertDialogDescription>
              Bu mijozni o'chirishni tasdiqlaysizmi? Bu amalni qaytarib bo'lmaydi.
              {customerToDelete && (
                <span className="block mt-2 font-semibold">
                  {customerToDelete.username} {customerToDelete.surname}
                </span>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setCustomerToDelete(null)}>
              Bekor qilish
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              O'chirish
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SidebarProvider>
  )
}
