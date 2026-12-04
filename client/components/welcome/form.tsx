"use client"

import React from "react"
import { useForm } from "@formspree/react"

const ProductRequest = () => {
  const [state, handleSubmit] = useForm("meagryea")

  return (
    <section id="contact" className="w-full px-4 py-12 sm:px-8 md:py-16">
      <div className="mx-auto max-w-[1050px]">
        {/* TICKET */}
        <div className="grid grid-cols-1 items-stretch gap-0 lg:grid-cols-[1fr_28px_1fr]">
          {/* LEFT PANEL */}
          <div className="hidden rounded-[24px] border-4 border-[#1C393F] bg-[#B8A85D] p-3 shadow-[0_8px_0_#1C393F] lg:block">
            <div className="flex h-full flex-col items-center justify-between rounded-[16px] border-2 border-dotted border-white/85 p-6 text-center sm:p-8">
              <div className="my-auto flex flex-col items-center py-6">
                <img
                  className="h-24 w-auto object-contain sm:h-28"
                  src="/images/logoPutih2.png"
                  alt="IndoSwalayan"
                />
              </div>

              <div className="w-full rounded-2xl bg-[#F8E6C2] p-5 text-left text-[#1C393F] sm:p-6">
                <p className="[font-family:var(--font-jakarta)] text-sm font-semibold sm:text-base">
                  Tidak menemukan barang yang kamu cari?
                </p>
                <p className="mt-2 [font-family:var(--font-poppins)] text-xs leading-relaxed text-[#1C393F]/85 sm:text-[13px]">
                  Tenang, kamu bisa mengajukan permintaan produk di sini agar
                  kami tahu produk apa yang ingin kamu temukan di toko kami!
                </p>
              </div>
            </div>
          </div>

          {/* TICKET PERFORATION SEPARATOR */}
          <div className="hidden items-center justify-center py-6 lg:flex">
            <div className="h-full w-3 border-x-4 border-dotted border-[#1C393F] bg-[#B8A85D]" />
          </div>

          {/* RIGHT PANEL */}
          <div className="rounded-[24px] border-4 border-[#1C393F] bg-[#B8A85D] p-3 shadow-[0_8px_0_#1C393F]">
            <div className="flex h-full flex-col justify-center rounded-[16px] border-2 border-dotted border-white/85 p-6 sm:p-8">
              {state.succeeded ? (
                /* SUCCESS */
                <div className="flex min-h-[320px] flex-col items-center justify-center text-center text-white">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EEBE20] text-3xl font-bold text-[#1C393F]">
                    ✓
                  </div>

                  <span className="mt-5 [font-family:var(--font-poppins)] text-[10px] tracking-[2px] text-white/80 uppercase">
                    Request submitted
                  </span>

                  <h3 className="mt-2 [font-family:var(--font-jakarta)] text-2xl font-bold">
                    Thank you!
                  </h3>

                  <p className="mt-2 max-w-[280px] [font-family:var(--font-poppins)] text-xs leading-relaxed text-white/85">
                    Permintaan produkmu berhasil dikirim. Terima kasih sudah
                    membantu kami!
                  </p>
                </div>
              ) : (
                /* REQUEST FORM */
                <>
                  <div className="mb-6 flex items-center justify-center gap-3 text-white">
                    <span className="h-[2px] flex-1 bg-white/70" />
                    <h2 className="[font-family:var(--font-jakarta)] text-xl font-bold whitespace-nowrap sm:text-2xl">
                      Request catalog
                    </h2>
                    <span className="h-[2px] flex-1 bg-white/70" />
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* EMAIL */}
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 inline-flex items-center gap-1.5 rounded-md bg-[#1C393F] px-2.5 py-0.5 [font-family:var(--font-poppins)] text-[11px] font-medium text-white"
                      >
                        Email
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="example@gmail.com"
                        className="h-[42px] w-full rounded-lg bg-[#E5E5E5] px-4 [font-family:var(--font-poppins)] text-xs text-[#1C393F] transition outline-none placeholder:text-[#1C393F]/45 focus:ring-2 focus:ring-[#EEBE20]"
                      />
                    </div>

                    {/* PRODUCT */}
                    <div>
                      <label
                        htmlFor="product"
                        className="mb-1.5 inline-flex items-center gap-1.5 rounded-md bg-[#1C393F] px-2.5 py-0.5 [font-family:var(--font-poppins)] text-[11px] font-medium text-white"
                      >
                        product request
                      </label>

                      <input
                        id="product"
                        name="name"
                        type="text"
                        required
                        maxLength={100}
                        placeholder="Contoh: Sabun mandi Lifebuoy"
                        className="h-[42px] w-full rounded-lg bg-[#E5E5E5] px-4 [font-family:var(--font-poppins)] text-xs text-[#1C393F] transition outline-none placeholder:text-[#1C393F]/45 focus:ring-2 focus:ring-[#EEBE20]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="product"
                        className="mb-1.5 inline-flex items-center gap-1.5 rounded-md bg-[#1C393F] px-2.5 py-0.5 [font-family:var(--font-poppins)] text-[11px] font-medium text-white"
                      >
                        name
                      </label>

                      <input
                        id="product"
                        name="product"
                        type="text"
                        required
                        maxLength={100}
                        placeholder="Contoh: Sabun mandi Lifebuoy"
                        className="h-[42px] w-full rounded-lg bg-[#E5E5E5] px-4 [font-family:var(--font-poppins)] text-xs text-[#1C393F] transition outline-none placeholder:text-[#1C393F]/45 focus:ring-2 focus:ring-[#EEBE20]"
                      />
                    </div>

                    {/* DESCRIPTION */}
                    <div>
                      <label
                        htmlFor="description"
                        className="mb-1.5 inline-flex items-center gap-1.5 rounded-md bg-[#1C393F] px-2.5 py-0.5 [font-family:var(--font-poppins)] text-[11px] font-medium text-white"
                      >
                        Description
                      </label>

                      <textarea
                        id="description"
                        name="description"
                        rows={4}
                        maxLength={500}
                        placeholder="Brand, ukuran, varian, atau detail lainnya..."
                        className="w-full resize-none rounded-lg bg-[#E5E5E5] p-3.5 [font-family:var(--font-poppins)] text-xs text-[#1C393F] transition outline-none placeholder:text-[#1C393F]/45 focus:ring-2 focus:ring-[#EEBE20]"
                      />
                    </div>

                    {/* ERROR */}
                    {state.errors && (
                      <p
                        role="alert"
                        className="rounded-md bg-[#1C393F] px-3 py-1.5 text-xs text-[#FFD1C5]"
                      >
                        Gagal mengirim permintaan. Silakan coba lagi.
                      </p>
                    )}

                    {/* SUBMIT */}
                    <button
                      type="submit"
                      disabled={state.submitting}
                      className="flex h-[42px] w-full items-center justify-center rounded-lg bg-[#1C393F] [font-family:var(--font-jakarta)] text-xs font-semibold text-white transition-all duration-300 hover:bg-[#EEBE20] hover:text-[#1C393F] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {state.submitting ? "Sending..." : "Send"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductRequest
