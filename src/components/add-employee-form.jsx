"use client"

import * as React from "react"
import {
    IconUser,
    IconPhone,
    IconCalendar,
    IconMail,
    IconLock,
    IconEye,
    IconEyeOff,
    IconUpload,
    IconUsers,
    IconX,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { api } from "@/lib/api"
import { toast } from "sonner"

export function AddEmployeeForm({ open, onOpenChange, editUser = null, onSuccess }) {
    const [showPassword, setShowPassword] = React.useState(false)
    const [isDragging, setIsDragging] = React.useState(false)
    const fileInputRef = React.useRef(null)
    const [formData, setFormData] = React.useState({
        firstName: "",
        lastName: "",
        phone: "",
        date: "",
        role: "",
        login: "",
        password: "",
        image: null,
    })
    const [isSubmitting, setIsSubmitting] = React.useState(false)
    const isEditMode = !!editUser

    // Edit mode da rasmni yuklash funksiyasi
    const loadImageForEdit = React.useCallback(async (imgUrl) => {
        if (!imgUrl) return null
        
        try {
            let blob
            if (imgUrl.startsWith('data:image')) {
                // Base64 string - uni blob ga o'tkazish
                const response = await fetch(imgUrl)
                blob = await response.blob()
            } else if (imgUrl.startsWith('http')) {
                // URL bo'lsa, uni yuklab blob ga o'tkazish
                const response = await fetch(imgUrl)
                blob = await response.blob()
            } else {
                // Base64 string (data: prefix bo'lmagan)
                const response = await fetch(`data:image/jpeg;base64,${imgUrl}`)
                blob = await response.blob()
            }
            return new File([blob], 'image.jpg', { type: blob.type })
        } catch (error) {
            console.error("Rasmni yuklashda xatolik:", error)
            return null
        }
    }, [])

    // Edit mode da ma'lumotlarni to'ldirish yoki formani tozalash
    React.useEffect(() => {
        if (open) {
            if (editUser) {
                // Edit mode - ma'lumotlarni to'ldirish
                const loadData = async () => {
                    const imageFile = await loadImageForEdit(editUser.imgUrl)
                    
                    setFormData({
                        firstName: editUser.username || "",
                        lastName: editUser.surname || "",
                        phone: editUser.phone || "",
                        date: "",
                        role: editUser.role || "",
                        login: editUser.email || "",
                        password: "",
                        image: imageFile,
                    })
                }
                loadData()
            } else {
                // Yangi user qo'shish - formani tozalash va bugungi sanani qo'shish
                const today = new Date()
                const year = today.getFullYear()
                const month = String(today.getMonth() + 1).padStart(2, '0')
                const day = String(today.getDate()).padStart(2, '0')
                const todayString = `${year}-${month}-${day}`
                
                setFormData({
                    firstName: "",
                    lastName: "",
                    phone: "",
                    date: todayString,
                    role: "",
                    login: "",
                    password: "",
                    image: null,
                })
            }
            // Password ko'rsatishni yopish
            setShowPassword(false)
        } else {
            // Modal yopilganda formani tozalash
            const today = new Date()
            const year = today.getFullYear()
            const month = String(today.getMonth() + 1).padStart(2, '0')
            const day = String(today.getDate()).padStart(2, '0')
            const todayString = `${year}-${month}-${day}`
            
            setFormData({
                firstName: "",
                lastName: "",
                phone: "",
                date: todayString,
                role: "",
                login: "",
                password: "",
                image: null,
            })
            setShowPassword(false)
        }
    }, [editUser, open, loadImageForEdit])

    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }))
    }

    const handleImageUpload = async (e) => {
        const file = e.target.files?.[0]
        if (file) {
            await validateAndSetImage(file)
        }
    }

    // Rasmni siqish funksiyasi
    const compressImage = (file, maxWidth = 800, maxHeight = 800, quality = 0.7) => {
        return new Promise((resolve) => {
            const reader = new FileReader()
            reader.onload = (e) => {
                const img = new Image()
                img.onload = () => {
                    const canvas = document.createElement('canvas')
                    let width = img.width
                    let height = img.height

                    // O'lchamlarni hisoblash
                    if (width > height) {
                        if (width > maxWidth) {
                            height = (height * maxWidth) / width
                            width = maxWidth
                        }
                    } else {
                        if (height > maxHeight) {
                            width = (width * maxHeight) / height
                            height = maxHeight
                        }
                    }

                    canvas.width = width
                    canvas.height = height

                    const ctx = canvas.getContext('2d')
                    ctx.drawImage(img, 0, 0, width, height)

                    canvas.toBlob(
                        (blob) => {
                            resolve(blob)
                        },
                        'image/jpeg',
                        quality
                    )
                }
                img.src = e.target.result
            }
            reader.readAsDataURL(file)
        })
    }

    const validateAndSetImage = async (file) => {
        // Fayl turini tekshirish
        if (!file.type.match(/^image\/(png|jpeg|jpg)$/)) {
            toast.error("Faqat PNG, JPG yoki JPEG formatidagi rasmlar qabul qilinadi")
            return
        }
        
        // Fayl hajmini tekshirish (5MB)
        if (file.size > 5 * 1024 * 1024) {
            toast.error("Rasm hajmi 5MB dan katta bo'lmasligi kerak")
            return
        }
        
        // Rasmni siqish
        try {
            const compressedFile = await compressImage(file)
            setFormData((prev) => ({ ...prev, image: compressedFile }))
        } catch (error) {
            console.error("Rasmni siqishda xatolik:", error)
            setFormData((prev) => ({ ...prev, image: file }))
        }
    }

    const handleDragOver = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(true)
    }

    const handleDragLeave = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)
    }

    const handleDrop = async (e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)

        const file = e.dataTransfer.files?.[0]
        if (file) {
            await validateAndSetImage(file)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        // Validatsiya
        if (!formData.firstName || !formData.lastName || !formData.phone || !formData.login || !formData.role) {
            toast.error("Barcha maydonlarni to'ldiring")
            return
        }

        if (!isEditMode && !formData.password) {
            toast.error("Parolni kiriting")
            return
        }

        // Password validatsiyasi - kamida 8 ta belgi
        if (formData.password && formData.password.length < 8) {
            toast.error("Parol kamida 8 ta belgidan iborat bo'lishi kerak")
            return
        }

        try {
            setIsSubmitting(true)
            
            // Rasmni yuborish - bir nechta variant
            let imgUrl = null
            if (formData.image && formData.image instanceof File) {
                try {
                    // Variant 1: Base64 string (faqat base64 qismi, data: prefix siz)
                    const reader = new FileReader()
                    imgUrl = await new Promise((resolve, reject) => {
                        reader.onload = () => {
                            try {
                                const result = reader.result
                                // data:image/jpeg;base64,/9j/4AAQ... formatidan faqat base64 qismini olish
                                if (result && typeof result === 'string') {
                                    // data: prefix va base64 qismini ajratish
                                    const base64Match = result.match(/^data:image\/[^;]+;base64,(.+)$/)
                                    if (base64Match && base64Match[1]) {
                                        // Faqat base64 qismini yuborish (prefix siz)
                                        resolve(base64Match[1])
                                    } else if (result.startsWith('data:')) {
                                        // Agar format noto'g'ri bo'lsa, to'liq string yuborish
                                        resolve(result)
                                    } else {
                                        // Agar base64 string bo'lsa (prefix bo'lmagan)
                                        resolve(result)
                                    }
                                } else {
                                    resolve(null)
                                }
                            } catch (error) {
                                console.error("Base64 parsing error:", error)
                                resolve(null)
                            }
                        }
                        reader.onerror = (error) => {
                            console.error("FileReader error:", error)
                            reject(error)
                        }
                        reader.readAsDataURL(formData.image)
                    })
                } catch (error) {
                    console.error("Rasmni o'qishda xatolik:", error)
                    imgUrl = null
                }
            } else if (formData.image && typeof formData.image === 'string') {
                // Agar rasm allaqachon string bo'lsa (edit mode)
                imgUrl = formData.image
            }

            // Sana formatini ISO formatiga o'tkazish
            let createdAt = null
            if (formData.date) {
                const dateObj = new Date(formData.date)
                createdAt = dateObj.toISOString()
            }

            const userData = {
                username: formData.firstName,
                surname: formData.lastName,
                phone: formData.phone,
                email: formData.login,
                role: formData.role,
            }

            // Edit mode da parol ixtiyoriy, yangi user da majburiy
            if (formData.password) {
                userData.password = formData.password
            }

            // Yangi user qo'shishda imgUrl va createdAt qo'shish
            if (!isEditMode) {
                if (imgUrl) {
                    userData.imgUrl = imgUrl
                }
                if (createdAt) {
                    userData.createdAt = createdAt
                }
            }

            let response
            if (isEditMode) {
                response = await api.editUser(editUser.id, userData)
                toast.success("Foydalanuvchi muvaffaqiyatli yangilandi")
            } else {
                response = await api.addUser(userData)
                toast.success("Foydalanuvchi muvaffaqiyatli qo'shildi")
            }

            // Formani tozalash
            setFormData({
                firstName: "",
                lastName: "",
                phone: "",
                date: "",
                role: "",
                login: "",
                password: "",
                image: null,
            })

            onOpenChange(false)
            
            // Parent component ga muvaffaqiyatli qo'shilganini bildirish
            if (onSuccess) {
                onSuccess()
            }
        } catch (error) {
            toast.error(error.message || "Xatolik yuz berdi")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Dialog 
            open={open} 
            onOpenChange={onOpenChange}
        >
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader className="flex flex-row items-center justify-between pb-4 border-b">
                    <div className="flex items-center gap-2">
                        <IconUsers className="size-6 text-[#FCD108]" />
                        <DialogTitle className="text-[20px] font-[600] text-[#1D293D] dark:text-white">
                            {isEditMode ? "Ishchini tahrirlash" : "Yangi ishchi qo'shish"}
                        </DialogTitle>
                    </div>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {/* Rasm yuklash bo'limi */}
                    <div 
                        className={`border-2 border-dashed rounded-lg p-6 transition-colors ${
                            isDragging 
                                ? "border-[#FCD108] bg-[#FCD108]/5" 
                                : "border-gray-300"
                        }`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        <div className="flex items-center gap-6">
                            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                                {formData.image ? (
                                    <img
                                        src={formData.image instanceof File 
                                            ? URL.createObjectURL(formData.image)
                                            : (editUser?.imgUrl?.startsWith('data:') || editUser?.imgUrl?.startsWith('http')
                                                ? editUser.imgUrl
                                                : editUser?.imgUrl
                                                    ? `data:image/jpeg;base64,${editUser.imgUrl}`
                                                    : URL.createObjectURL(formData.image))}
                                        alt="Preview"
                                        className="w-24 h-24 rounded-full object-cover"
                                        onError={(e) => {
                                            e.target.style.display = 'none'
                                        }}
                                    />
                                ) : editUser?.imgUrl ? (
                                    <img
                                        src={editUser.imgUrl.startsWith('data:') || editUser.imgUrl.startsWith('http')
                                            ? editUser.imgUrl
                                            : `data:image/jpeg;base64,${editUser.imgUrl}`}
                                        alt="Preview"
                                        className="w-24 h-24 rounded-full object-cover"
                                        onError={(e) => {
                                            e.target.style.display = 'none'
                                        }}
                                    />
                                ) : (
                                    <IconUser className="size-12 text-gray-400" />
                                )}
                            </div>
                            <div className="flex flex-col gap-2">
                                <span className="text-[16px] font-[500] text-[#1D293D] dark:text-white">
                                    Rasm yuklash
                                </span>
                                <span className="text-[14px] text-[#90A1B9] dark:text-white">
                                    PNG, JPG - MAX 5MB
                                </span>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/png,image/jpeg,image/jpg"
                                    onChange={handleImageUpload}
                                    className="hidden"
                                />
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="flex items-center gap-2"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <IconUpload className="size-4" />
                                    Rasm yuklash
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Form fieldlari - 2 ustun */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Chap ustun */}
                        <div className="flex flex-col gap-6">
                            <Field>
                                <FieldLabel className="text-[14px] font-[500] text-[#1D293D] dark:text-white">
                                    Ishchi ismi
                                </FieldLabel>
                                <div className="relative">
                                    <IconUser className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#00000080]" />
                                    <Input
                                        placeholder="Ism"
                                        value={formData.firstName}
                                        onChange={(e) => handleInputChange("firstName", e.target.value)}
                                        className="pl-10 rounded-lg"
                                    />
                                </div>
                            </Field>

                            <Field>
                                <FieldLabel className="text-[14px] font-[500] text-[#1D293D] dark:text-white">
                                    Telefon raqami
                                </FieldLabel>
                                <div className="relative">
                                    <IconPhone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#00000080]" />
                                    <Input
                                        placeholder="+998 99 123 45 67"
                                        value={formData.phone}
                                        onChange={(e) => handleInputChange("phone", e.target.value)}
                                        className="pl-10 rounded-lg"
                                    />
                                </div>
                            </Field>

                            <Field>
                                <FieldLabel className="text-[14px] font-[500] text-[#1D293D] dark:text-white">
                                    Rol tanlash
                                </FieldLabel>
                                <Select
                                    value={formData.role}
                                    onValueChange={(value) => handleInputChange("role", value)}
                                >
                                    <SelectTrigger className="rounded-lg">
                                        <SelectValue placeholder="Sotuvchi" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="admin">Admin</SelectItem>
                                        <SelectItem value="cashier">Kassir</SelectItem>
                                        <SelectItem value="master">Usta</SelectItem>
                                        <SelectItem value="seller">Sotuvchi</SelectItem>
                                        <SelectItem value="accountant">Buxgalter</SelectItem>
                                    </SelectContent>
                                </Select>
                            </Field>

                            <div className="flex flex-col gap-4">
                                <span className="text-[16px] font-[600] text-[#1D293D] dark:text-white">
                                    Parol yaratish
                                </span>
                                <Field>
                                    <FieldLabel className="text-[14px] font-[500] text-[#1D293D] dark:text-white">
                                        Parol {isEditMode && "(O'zgartirish uchun kiriting)"}
                                    </FieldLabel>
                                    <div className="relative">
                                        <IconLock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#00000080]" />
                                        <Input
                                            type={showPassword ? "text" : "password"}
                                            placeholder={isEditMode ? "Parolni o'zgartirish uchun kiriting" : "*********"}
                                            value={formData.password}
                                            onChange={(e) => handleInputChange("password", e.target.value)}
                                            className="pl-10 pr-10 rounded-lg"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#00000080]"
                                        >
                                            {showPassword ? (
                                                <IconEyeOff className="size-5" />
                                            ) : (
                                                <IconEye className="size-5" />
                                            )}
                                        </button>
                                    </div>
                                </Field>
                            </div>
                        </div>

                        {/* O'ng ustun */}
                        <div className="flex flex-col gap-6 justify-between">
                            <div className="flex flex-col gap-6">
                                <Field>
                                    <FieldLabel className="text-[14px] font-[500] text-[#1D293D] dark:text-white">
                                        Ishchi familiyasi
                                    </FieldLabel>
                                    <div className="relative">
                                        <IconUser className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#00000080]" />
                                        <Input
                                            placeholder="Familiya"
                                            value={formData.lastName}
                                            onChange={(e) => handleInputChange("lastName", e.target.value)}
                                            className="pl-10 rounded-lg"
                                        />
                                    </div>
                                </Field>

                                <Field>
                                    <FieldLabel className="text-[14px] font-[500] text-[#1D293D] dark:text-white">
                                        Sana
                                    </FieldLabel>
                                    <div className="relative">
                                        <IconCalendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#00000080]" />
                                        <Input
                                            type="date"
                                            value={formData.date}
                                            onChange={(e) => handleInputChange("date", e.target.value)}
                                            className="pl-10 rounded-lg"
                                        />
                                    </div>
                                </Field>
                            </div>

                            <Field>
                                <FieldLabel className="text-[14px] font-[500] text-[#1D293D] dark:text-white">
                                    Login
                                </FieldLabel>
                                <div className="relative">
                                    <IconMail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#00000080]" />
                                    <Input
                                        type="email"
                                        placeholder="admin@gmail.com"
                                        value={formData.login}
                                        onChange={(e) => handleInputChange("login", e.target.value)}
                                        className="pl-10 rounded-lg"
                                    />
                                </div>
                            </Field>
                        </div>
                    </div>

                    <DialogFooter className="flex flex-row justify-end gap-4 pt-4 border-t">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            className="rounded-lg"
                        >
                            Bekor qilish
                        </Button>
                        <Button
                            type="submit"
                            className="bg-[#FCD108] text-black hover:bg-[#FCD108]/90 rounded-lg"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Saqlanmoqda..." : "Saqlash"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
