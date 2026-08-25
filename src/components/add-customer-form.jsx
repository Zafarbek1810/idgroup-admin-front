"use client"

import * as React from "react"
import {
  IconUser,
  IconPhone,
  IconUserPlus,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { api } from "@/lib/api"
import { toast } from "sonner"

const emptyForm = () => ({
  username: "",
  surname: "",
  phone: "",
  type: "user",
  balance: "",
})

export function AddCustomerForm({
  open,
  onOpenChange,
  editCustomer = null,
  onSuccess,
}) {
  const [formData, setFormData] = React.useState(emptyForm)
  const [submitting, setSubmitting] = React.useState(false)

  React.useEffect(() => {
    if (!open) return
    if (editCustomer) {
      setFormData({
        username: editCustomer.username ?? "",
        surname: editCustomer.surname ?? "",
        phone: editCustomer.phone ?? "",
        type: editCustomer.type ?? "user",
        balance:
          editCustomer.balance != null && editCustomer.balance !== ""
            ? String(editCustomer.balance)
            : "",
      })
    } else {
      setFormData(emptyForm())
    }
  }, [open, editCustomer])

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const payloadAdd = {
        username: formData.username.trim(),
        surname: formData.surname.trim(),
        phone: formData.phone.trim(),
        type: formData.type,
      }
      if (!payloadAdd.username || !payloadAdd.surname || !payloadAdd.phone) {
        toast.error("Ism, familiya va telefonni to'ldiring")
        setSubmitting(false)
        return
      }

      if (editCustomer) {
        const balanceNum = Number(formData.balance)
        await api.editCustomer(editCustomer.id, {
          ...payloadAdd,
          balance: Number.isFinite(balanceNum) ? balanceNum : 0,
        })
        toast.success("Mijoz yangilandi")
      } else {
        await api.addCustomer(payloadAdd)
        toast.success("Mijoz qo'shildi")
      }
      onOpenChange(false)
      onSuccess?.()
    } catch (error) {
      toast.error(error.message || "Xatolik yuz berdi")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between pb-4 border-b">
          <div className="flex items-center gap-2">
            <IconUserPlus className="size-6 text-[#FCD108]" />
            <DialogTitle className="text-[20px] font-[600] text-[#1D293D]">
              {editCustomer ? "Mijozni tahrirlash" : "Yangi mijoz qo'shish"}
            </DialogTitle>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-6">
              <Field>
                <FieldLabel className="text-[14px] font-[500] text-[#1D293D]">
                  Ism
                </FieldLabel>
                <div className="relative">
                  <IconUser className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#00000080]" />
                  <Input
                    placeholder="Ism"
                    value={formData.username}
                    onChange={(e) => handleInputChange("username", e.target.value)}
                    className="pl-10 rounded-lg"
                  />
                </div>
              </Field>

              <Field>
                <FieldLabel className="text-[14px] font-[500] text-[#1D293D]">
                  Telefon raqami
                </FieldLabel>
                <div className="relative">
                  <IconPhone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#00000080]" />
                  <Input
                    placeholder="+998911234567"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="pl-10 rounded-lg"
                  />
                </div>
              </Field>

              <Field>
                <FieldLabel className="text-[14px] font-[500] text-[#1D293D]">
                  Tur
                </FieldLabel>
                <Select
                  value={formData.type}
                  onValueChange={(value) => handleInputChange("type", value)}
                >
                  <SelectTrigger className="rounded-lg">
                    <SelectValue placeholder="Tur" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">Oddiy mijoz</SelectItem>
                    <SelectItem value="permanent">Doimiy mijoz</SelectItem>
                    <SelectItem value="company">Tashkilot</SelectItem>
                    <SelectItem value="wholesale">Ulgurji mijoz</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="flex flex-col gap-6">
              <Field>
                <FieldLabel className="text-[14px] font-[500] text-[#1D293D]">
                  Familiya
                </FieldLabel>
                <div className="relative">
                  <IconUser className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#00000080]" />
                  <Input
                    placeholder="Familiya"
                    value={formData.surname}
                    onChange={(e) => handleInputChange("surname", e.target.value)}
                    className="pl-10 rounded-lg"
                  />
                </div>
              </Field>

              {editCustomer && (
                <Field>
                  <FieldLabel className="text-[14px] font-[500] text-[#1D293D]">
                    Balans
                  </FieldLabel>
                  <Input
                    type="number"
                    placeholder="0"
                    value={formData.balance}
                    onChange={(e) => handleInputChange("balance", e.target.value)}
                    className="rounded-lg"
                  />
                </Field>
              )}
            </div>
          </div>

          <DialogFooter className="flex flex-row justify-end gap-4 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-lg"
              disabled={submitting}
            >
              Bekor qilish
            </Button>
            <Button
              type="submit"
              className="bg-[#FCD108] text-black hover:bg-[#FCD108]/90 rounded-lg"
              disabled={submitting}
            >
              {submitting ? "Saqlanmoqda..." : "Saqlash"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
