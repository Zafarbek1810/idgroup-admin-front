'use client'

import { LoginForm } from "@/components/login-form"

export default function Home() {
  return (
    <div className="flex justify-end loginDiv">
      <div className="bg-muted relative hidden lg:block" style={{ width: '50%' }}>
        <img
          src="/images/login.jpg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale" />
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
  )
}
