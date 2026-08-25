"use client"

import { LoginForm } from "@/components/login-form"
import './login.css'
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"
import { useEffect, useState } from "react"

export default function LoginPage() {
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Tokenlarni olish
        const accessToken = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null
        const refreshToken = typeof window !== "undefined" ? localStorage.getItem("refreshToken") : null

        if (!accessToken && !refreshToken) {
          // Tokenlar yo'q, login page da qolish
          setIsChecking(false)
          return
        }

        // Access token mavjud bo'lsa, uni tekshirish
        if (accessToken) {
          try {
            await api.verifyToken(accessToken)
            // Token yaroqli, dashboard ga o'tish
            router.replace("/dashboard")
            return
          } catch (error) {
            // Token eskirgan, refresh token dan foydalanish
            console.log("Access token eskirgan, refresh token dan foydalanilmoqda...")
          }
        }

        // Refresh token dan foydalanish
        if (refreshToken) {
          try {
            await api.refreshToken(refreshToken)
            // Token yangilandi, dashboard ga o'tish
            router.replace("/dashboard")
            return
          } catch (error) {
            // Refresh token ham eskirgan, login page da qolish
            console.log("Refresh token ham eskirgan")
            api.logout()
          }
        }

        setIsChecking(false)
      } catch (error) {
        console.error("Auth check error:", error)
        setIsChecking(false)
      }
    }

    checkAuth()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (isChecking) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Tekshirilmoqda...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-end loginDiv bg-white">
      <div className="bg-muted relative hidden lg:block" style={{ width: '50%' }}>
        <img
          src="/images/login.jpg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover " />
      </div>
      <div className="flex flex-col gap-4 p-6 md:p-10 h-screen bg-[#fff] items-center justify-center"
        style={{ width: '60%', borderTopLeftRadius: '70px', borderBottomLeftRadius: '70px', transform: 'translateX(-10%)' }}
      >
        <div className="flex flex-1 items-center justify-center bg-[#FCD108] w-[500px] shadow-[0px_0px_20px_0px_rgba(252,209,8,1)] rounded-[20px]">
          <div className="w-full px-[47px]">
            <LoginForm />
          </div>
        </div>
         
      </div>
    </div>
  );
}
