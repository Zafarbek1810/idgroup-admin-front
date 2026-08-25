"use client"

import * as React from "react"
import { IconCamera, IconEye, IconEyeOff, IconLock, IconMail, IconArrowRight, IconMailOpened } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"
import { toast } from "sonner"

export function LoginForm({
  className,
  ...props
}) {
  const [showPassword, setShowPassword] = React.useState(false)
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await api.login(email, password)
      
      // Tokenlarni localStorage ga saqlash (api.login ichida allaqachon saqlanadi)
      if (response.accessToken && response.refreshToken) {
        toast.success("Muvaffaqiyatli kirildi!")
        router.push("/dashboard")
      }
    } catch (error) {
      toast.error(error.message || "Login yoki parol noto'g'ri")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form className={cn("flex flex-col gap-6", className)} onSubmit={handleSubmit} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center mb-6">
          <img src="/images/3x.png" alt="logo" width={119} height={119} />
          <h1 className="text-[16px] font-[500] text-black">
            Boshqaruv tizimiga xush kelibsiz
          </h1>
        </div>
        <Field>
          <FieldLabel htmlFor="email" className="text-[14px] font-[500] text-[#314158]">Email yoki Login</FieldLabel>
          <div className="relative">
            <IconMailOpened className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#00000080]" />
            <Input
              id="email"
              type="email"
              placeholder="admin@gmail.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              className="pl-10 text-black bg-[#F8FAFC] border-black/20 rounded-[14px] h-[55px]"
            />
          </div>
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password" className="text-[14px] font-[500] text-[#314158]">Parol</FieldLabel>
          </div>
          <div className="relative">
            <IconLock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#00000080]" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="********"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              className="pl-10 pr-10 text-black bg-[#F8FAFC] border-black/20 rounded-[14px] h-[55px]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isLoading}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#00000080]"
            >
              {showPassword ? <IconEyeOff className="size-5" /> : <IconEye className="size-5" />}
            </button>
          </div>
        </Field>
        <Field>
          <FieldLabel htmlFor="remember" className="text-[14px] font-[500] text-[#155DFC] text-center">
            <a href="#">Unutdingizmi?</a>
          </FieldLabel>
        </Field>
        <Field>
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-black text-white font-[900] hover:bg-black/90 h-11 rounded-[14px] disabled:opacity-50"
          >
            {isLoading ? "Kutilmoqda..." : "Tizimga kirish"} <IconArrowRight className="size-4" />
          </Button>
        </Field>
        <Field>
          <Button
            type="button"
            variant="outline"
            className="w-full bg-black text-white font-[900] hover:bg-black/90 border-black h-11 rounded-[14px]"
          >
            <IconCamera className="size-4" />
            Kamera orqali kirish
          </Button>
        </Field>
        <Field className="text-center text-[14px] text-[#90A1B9] mt-[25px]">
            © 2026 Flour Factory. Barcha huquqlar himoyalangan
          </Field>
      </FieldGroup>
    </form>
  );
}
