"use client"

import { useState } from "react"
import { formatRupiah } from "@/utils/product"
import type { Product, StockStatus } from "@/utils/productType"

const STATUS: Record<StockStatus, { label: string; dot: string }> = {
  available: { label: "in stock", dot: "#2E9D50" },
  low: { label: "low stock", dot: "#EEBE20" },
  out: { label: "out of stock", dot: "#D94A40" },
}

export default function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false)
  const status = STATUS[product.status]

  return (
    // pl-12 = ruang untuk setengah gambar yang keluar dari container
    <article className="relative pl-12">
      {/* PRODUCT IMAGE (setengah keluar container, posisi tetap saat expand) */}
      <div className="pointer-events-none absolute top-3 left-0 z-10 h-24 w-24 overflow-hidden rounded-[20px] bg-[#F8E6C2] shadow-md">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#1C393F]/60">
            <span className="text-2xl">🛒</span>
            <span className="text-[10px] font-medium">No image</span>
          </div>
        )}
      </div>

      {/* CONTAINER */}
      <div className="overflow-hidden rounded-[20px] bg-[#1C393F] text-white">
        {/* HEADER (area yang diklik) */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex h-[120px] w-full cursor-pointer flex-col justify-between py-4 pr-5 pl-[64px] text-left"
        >
          <div className="min-w-0">
            <h3 className="line-clamp-1 [font-family:var(--font-jakarta)] text-lg font-medium text-white">
              {product.name}
            </h3>
            <p className="mt-1 [font-family:var(--font-poppins)] text-xs text-white/90">
              Price : {formatRupiah(product.price)}
            </p>
          </div>

          <div className="flex items-center justify-end gap-1.5">
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: status.dot }}
            />
            <span className="[font-family:var(--font-poppins)] text-xs text-white underline underline-offset-2">
              {status.label}
            </span>
          </div>
        </button>

        {/* DESCRIPTION (expand ke bawah) */}
        <div
          className={`grid transition-[grid-template-rows] duration-300 ease-out ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="mx-5 border-t border-white/15 pt-3 pb-4">
              <p className="[font-family:var(--font-poppins)] text-xs leading-relaxed text-white/80">
                {product.description || "Belum ada deskripsi untuk produk ini."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
