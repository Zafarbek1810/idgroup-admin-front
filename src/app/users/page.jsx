"use client"

import * as React from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { DataTable, TableCellViewer } from "@/components/data-table";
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
  IconUser,
  IconCheck,
  IconX,
  IconStar,
  IconUserCheck,
  IconUserOff,
  IconUserX,
  IconUserStar,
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
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group"
import { Search, UserPlus } from "lucide-react"
import { AddEmployeeForm } from "@/components/add-employee-form"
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


export default function Page() {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [editUser, setEditUser] = React.useState(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false)
  const [userToDelete, setUserToDelete] = React.useState(null)
  const [users, setUsers] = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [pagination, setPagination] = React.useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  })
  const [roleFilter, setRoleFilter] = React.useState("all")
  const [searchQuery, setSearchQuery] = React.useState("")

  const filteredUsers = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return users.filter((user) => {
      if (roleFilter !== "all" && user.role !== roleFilter) {
        return false
      }
      if (!q) return true
      const fullName = `${user.username || ""} ${user.surname || ""}`.toLowerCase()
      const email = (user.email || "").toLowerCase()
      const phone = String(user.phone || "")
      return (
        fullName.includes(q) ||
        email.includes(q) ||
        phone.includes(q)
      )
    })
  }, [users, roleFilter, searchQuery])

  const fetchUsers = React.useCallback(async (page = 1, limit = 10) => {
    try {
      setLoading(true)
      const response = await api.getUsers(page, limit)
      if (response && response.data) {
        setUsers(response.data)
        if (response.meta) {
          setPagination({
            page: response.meta.page,
            limit: response.meta.limit,
            total: response.meta.total,
            totalPages: response.meta.totalPages
          })
        }
      }
    } catch (error) {
      toast.error(error.message || "Foydalanuvchilarni yuklashda xatolik yuz berdi")
      console.error("Error fetching users:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    fetchUsers(pagination.page, pagination.limit)
  }, [pagination.page, pagination.limit, fetchUsers])

  const handleEditClick = (user) => {
    setEditUser(user)
    setIsDialogOpen(true)
  }

  const handleAddClick = () => {
    setEditUser(null)
    setIsDialogOpen(true)
  }

  const handleDialogClose = (open) => {
    setIsDialogOpen(open)
    if (!open) {
      setEditUser(null)
    }
  }

  const handleSuccess = () => {
    // Ma'lumotlarni qayta yuklash
    fetchUsers(pagination.page, pagination.limit)
  }

  const handleDeleteClick = (user) => {
    setUserToDelete(user)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!userToDelete) return

    try {
      await api.deleteUser(userToDelete.id)
      toast.success("Foydalanuvchi muvaffaqiyatli o'chirildi")
      setDeleteDialogOpen(false)
      setUserToDelete(null)
      // Ma'lumotlarni qayta yuklash
      fetchUsers(pagination.page, pagination.limit)
    } catch (error) {
      toast.error(error.message || "Foydalanuvchini o'chirishda xatolik yuz berdi")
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
            aria-label="Select all" />
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center justify-center">
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row" />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "name",
      header: "Ism Familiya",
      cell: ({ row }) => {
        const fullName = `${row.original.username || ''} ${row.original.surname || ''}`.trim()
        // Base64 yoki URL rasmni ko'rsatish
        const imageSrc = row.original.imgUrl
          ? (row.original.imgUrl.startsWith('data:') || row.original.imgUrl.startsWith('http')
            ? row.original.imgUrl
            : `data:image/jpeg;base64,${row.original.imgUrl}`)
          : null

        return <div className="flex items-center gap-2">
          {imageSrc && (
            <img
              src={imageSrc}
              alt={fullName}
              width={40}
              height={40}
              className="rounded-full object-cover"
              onError={(e) => {
                // Rasm yuklanmasa, yashirish
                e.target.style.display = 'none'
              }}
            />
          )}
          <div className="flex flex-col">
            <span className="text-[14px] font-[500] text-[#181D27] dark:text-white">{fullName || 'Noma\'lum'}</span>
            <span className="text-[14px] font-[400] text-[#535862] dark:text-white">{row.original.email || ''}</span>
          </div>
        </div>
      },
      enableHiding: false,
    },
    {
      accessorKey: "phone",
      header: "Telefon raqam",
      cell: ({ row }) => {
        return row.original.phone
      },
    },
    {
      accessorKey: "role",
      header: "Rol",
      cell: ({ row }) => {
        const roleMap = {
          "admin": "Admin",
          "cashier": "Kassir",
          "master": "Usta",
          "seller": "Sotuvchi",
          "accountant": "Buxgalter"
        }
        const roleName = roleMap[row.original.role] || row.original.role || "Noma'lum"
        return (
          <Badge variant="outline" className="text-muted-foreground px-1.5 rounded-[6px]">
            <div className="w-[6px] h-[6px] rounded-full bg-[#17B26A]"></div>
            {roleName}
          </Badge>
        )
      },
    },
    {
      accessorKey: "createdAt",
      header: "Vaqt",
      cell: ({ row }) => {
        if (!row.original.createdAt) return "Noma'lum"
        const date = new Date(row.original.createdAt)
        const day = String(date.getDate()).padStart(2, '0')
        const month = String(date.getMonth() + 1).padStart(2, '0')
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
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)"
        }
      }>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col p-4">
          <div className="@container/main flex flex-1 flex-col gap-2" >
            <div className="">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                {/* Jami ishchilar soni */}
                <div style={{ boxShadow: '0px 0px 5px 0px #FCD108' }} className="bg-[#FCD1081A] h-[130px] border border-[#FCD108] rounded-lg p-4 flex items-center gap-4">
                  <IconUsers className="w-[80px] h-[80px] text-[#FCD108]" />
                  <div className="flex flex-col">
                    <span className="text-[20px] font-[600] text-[#62748E] dark:text-white">Jami ishchilar soni</span>
                    <span className="text-[40px] font-[800] text-[#1D293D] dark:text-white text-center">57</span>
                  </div>
                </div>

                {/* Bugun ishga kelganlar */}
                <div style={{ boxShadow: '0px 0px 5px 0px #FCD108' }} className="bg-[#FCD1081A] h-[130px] border border-[#FCD108] rounded-lg p-4 flex items-center gap-4">
                  <IconUserCheck className="w-[80px] h-[80px] text-[#FCD108]" />
                  <div className="flex flex-col">
                    <span className="text-[20px] font-[600] text-[#62748E] dark:text-white">Bugun ishga kelganlar</span>
                    <span className="text-[40px] font-[800] text-[#1D293D] dark:text-white text-center">41</span>
                  </div>
                </div>

                {/* Bugun ishga kelmaganlar */}
                <div style={{ boxShadow: '0px 0px 5px 0px #FCD108' }} className="bg-[#FCD1081A] h-[130px] border border-[#FCD108] rounded-lg p-4 flex items-center gap-4">
                  <IconUserX className="w-[80px] h-[80px] text-[#FCD108]" />
                  <div className="flex flex-col">
                    <span className="text-[20px] font-[600] text-[#62748E] dark:text-white">Bugun ishga kelmaganlar</span>
                    <span className="text-[40px] font-[800] text-[#1D293D] dark:text-white text-center">16</span>
                  </div>
                </div>

                {/* Faol ishchilar soni */}
                <div style={{ boxShadow: '0px 0px 5px 0px #FCD108' }} className="bg-[#FCD1081A] h-[130px] border border-[#FCD108] rounded-lg p-4 flex items-center gap-4">
                  <IconUserStar className="w-[80px] h-[80px] text-[#FCD108]" />
                  <div className="flex flex-col">
                    <span className="text-[20px] font-[600] text-[#62748E] dark:text-white">Faol ishchilar soni</span>
                    <span className="text-[40px] font-[800] text-[#1D293D] dark:text-white text-center">31</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 rounded-[10px]" style={{
              boxShadow: '0px 0px 5px 0px #00000040'
            }}>
              <div className="filter ">
                <div className="top px-4 mb-[16px]">
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink href="#">Bosh sahifa</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbLink href="#">Foydalanuvchilar</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbPage>Ishchilar</BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                </div>
                <div className="bottom px-4 flex justify-between items-center ">
                  <h3 className="text-[24px] font-[400] text-[#000000] dark:text-[#FFFFFF]">Ishchilar ro'yhati</h3>
                  <div className="flex items-center gap-2">
                    <Select value={roleFilter} onValueChange={setRoleFilter}>
                      <SelectTrigger className="w-full w-48 rounded-lg">
                        <SelectValue placeholder="Rolni tanlang" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Barchasi </SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="cashier">Kassir</SelectItem>
                        <SelectItem value="master">Usta</SelectItem>
                        <SelectItem value="seller">Sotuvchi</SelectItem>
                        <SelectItem value="accountant">Buxgalter</SelectItem>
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
                      <UserPlus className="text-[#1D293D]text-[100]" /> Ishchi qo'shish
                    </Button>
                  </div>
                </div>
              </div>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <span className="text-[14px] text-[#535862]">Yuklanmoqda...</span>
                </div>
              ) : (
                <>
                  <DataTable
                    data={filteredUsers}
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
                              className={pagination.page === 1 ? "text-gray-400" : "text-black"}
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
                                for (let i = totalPages - 3; i <= totalPages; i++) {
                                  pages.push(i)
                                }
                              } else {
                                pages.push("ellipsis")
                                for (let i = currentPage - 1; i <= currentPage + 1; i++) {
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
                                    setPagination((prev) => ({ ...prev, page }))
                                  }
                                >
                                  <span className="text-sm font-medium">{page}</span>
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
                                page: Math.min(prev.totalPages, prev.page + 1),
                              }))
                            }
                            disabled={pagination.page === pagination.totalPages}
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
      <AddEmployeeForm
        open={isDialogOpen}
        onOpenChange={handleDialogClose}
        editUser={editUser}
        onSuccess={handleSuccess}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Foydalanuvchini o'chirish</AlertDialogTitle>
            <AlertDialogDescription>
              Siz rostdan ham bu foydalanuvchini o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi.
              {userToDelete && (
                <span className="block mt-2 font-semibold">
                  {userToDelete.username} {userToDelete.surname}
                </span>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setUserToDelete(null)}>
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
    </SidebarProvider >
  );
}
