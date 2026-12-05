"use client"

import { Button } from "@/components/ui/button"
import api from "@/lib/api"
import React, { useEffect, useState } from "react"
import userData from "@/utils/userData"
import { useRouter } from "next/navigation"
import axios from "axios"
import { isTokenExpired } from "@/utils/token.vaalidation"
import { ArrowLeft, Eye, EyeOff } from "lucide-react"
import Link from "next/link"

const Forgot = () => {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [otp, setOtp] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [sendingOtp, setSendingOtp] = useState(false)
  const [status, setStatus] = useState(false)

  useEffect(() => {
    const data = userData.get()

    if (data?.token && !isTokenExpired(data.token)) {
      router.push("/dashboard")
    }
  }, [router])

  // =====================================
  // KIRIM OTP
  // =====================================

  const sendOtpHandler = async () => {
    setMessage("")
    setStatus(false)

    if (!email.trim()) {
      return setMessage("Email wajib diisi!")
    }

    try {
      setSendingOtp(true)

      const response = await api.post("/reset/request/otp", {
        email: email.trim(),
      })

      setMessage(response.data.message)
      setStatus(true)
    } catch (error: unknown) {
      console.error("Send OTP failed:", error)

      setMessage(
        (axios.isAxiosError(error) &&
          (error.response?.data?.message as string | undefined)) ||
          "Gagal mengirim OTP. Coba lagi."
      )
    } finally {
      setSendingOtp(false)
    }
  }

  // =====================================
  // RESET PASSWORD
  // =====================================

  const changeHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setMessage("")
    setStatus(false)

    if (!email.trim() || !password.trim() || !otp.trim()) {
      return setMessage("Email, OTP, dan password wajib diisi!")
    }

    if (password.length < 8) {
      return setMessage("Password minimal 8 karakter!")
    }

    if (!/^\d{6}$/.test(otp)) {
      return setMessage("OTP harus terdiri dari 6 digit!")
    }

    try {
      setLoading(true)

      const response = await api.post("/reset/request/password", {
        email: email.trim(),
        otp,
        newPassword: password,
      })

      setMessage(response.data.message)
      setStatus(true)

      setPassword("")
      setOtp("")

      setTimeout(() => {
        router.push("/login")
      }, 5000)
    } catch (error: unknown) {
      console.error("Change password failed:", error)

      setMessage(
        (axios.isAxiosError(error) &&
          (error.response?.data?.message as string | undefined)) ||
          "Terjadi kesalahan saat mengganti password. Coba lagi."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8 sm:px-6">
      <div className="flex w-full max-w-5xl flex-col items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10 md:p-12 lg:flex-row lg:justify-center lg:gap-20 lg:p-16">
        <div className="flex flex-col space-y-2">
          <Link
            className="flex gap-1 text-xs text-slate-400 hover:text-black"
            href={"/login"}
          >
            <ArrowLeft size={16} strokeWidth={1.25} />
            Back
          </Link>
          {/* Logo */}
          <div className="flex h-56 w-56 max-w-full justify-center rounded-tr-[60px] rounded-bl-[60px] border border-blue-700 sm:h-72 sm:w-72 sm:rounded-tr-[90px] sm:rounded-bl-[90px]">
            <img
              src="/images/indoSwalayan2.png"
              alt="IndoSwalayan Logo"
              className="h-auto w-40 object-contain sm:w-52 lg:max-w-sm"
            />
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={changeHandler}
          className="flex w-full flex-col space-y-4 lg:w-1/2"
        >
          <div className="mb-2">
            <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
              Forgot Password?
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Masukkan email untuk menerima OTP dan membuat password baru.
            </p>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-slate-700"
            >
              Email
            </label>

            <input
              id="email"
              className="h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 text-sm transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan email"
              required
            />
          </div>

          {/* OTP + Send OTP */}
          <div className="flex flex-col gap-2">
            <label htmlFor="otp" className="text-sm font-medium text-slate-700">
              Verification Code
            </label>

            <div className="flex items-center gap-2">
              <input
                id="otp"
                className="h-11 min-w-0 flex-1 rounded-lg border border-slate-300 bg-slate-50 px-4 text-sm transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                placeholder="Masukkan OTP"
                required
              />

              <Button
                type="button"
                variant="secondary"
                disabled={sendingOtp || !email.trim()}
                onClick={sendOtpHandler}
                className="h-11 shrink-0 px-4"
              >
                {sendingOtp ? "Sending..." : "Send OTP"}
              </Button>
            </div>

            <p className="text-xs text-slate-500">
              Kode OTP akan dikirim ke alamat email yang terdaftar.
            </p>
          </div>

          {/* New Password */}

          {/* New Password */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-700"
            >
              New Password
            </label>

            <div className="relative">
              <input
                id="password"
                className="h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 pr-12 text-sm transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password baru"
                minLength={8}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-500 transition hover:text-slate-800"
                aria-label={
                  showPassword ? "Sembunyikan password" : "Lihat password"
                }
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Password minimal 8 karakter.
            </p>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            variant="secondary"
            disabled={loading || sendingOtp}
            className="h-11 w-full"
          >
            {loading ? "Changing Password..." : "Change Password"}
          </Button>

          {/* Message */}
          {message && (
            <div
              className={`rounded-lg border p-3 text-sm ${
                status
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-red-200 bg-red-50 text-red-600"
              }`}
            >
              {message}
            </div>
          )}
        </form>
      </div>
    </main>
  )
}

export default Forgot
