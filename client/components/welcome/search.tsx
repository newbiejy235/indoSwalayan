"use client"

import { useMemo, useState } from "react"
import ProductCard from "@/components/welcome/productCard"
import type { Product } from "@/utils/productType"

interface Props {
  products: Product[]
  loading: boolean
  error: string | null
  onRetry: () => void
}

export default function ProductGrid({
  products,
  loading,
  error,
  onRetry,
}: Props) {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q
      ? products.filter((p) => p.name.toLowerCase().includes(q))
      : products
  }, [products, query])

  return (
    <section
      id="product"
      className="mx-auto max-w-[1300px] px-4 pt-12 pb-20 sm:px-12 sm:pt-16 sm:pb-28"
    >
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="flex flex-col items-start [font-family:var(--font-jakarta)]">
          <span className="rounded-t-xl rounded-br-xl bg-[#EEBE20] px-6 py-1.5 text-base font-bold text-[#1C393F] sm:text-lg">
            Product
          </span>
          <span className="-mt-1 ml-6 rounded-b-xl rounded-tr-xl bg-[#1C393F] px-7 py-1.5 text-base font-bold text-white sm:text-lg">
            Catalog
          </span>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search.."
          aria-label="Cari produk berdasarkan nama"
          className="w-full rounded-xl bg-[#B8A85D] px-5 py-3 [font-family:var(--font-poppins)] text-sm text-white transition-shadow outline-none placeholder:font-normal placeholder:text-white/85 focus:ring-2 focus:ring-[#EEBE20] sm:max-w-[360px]"
        />
      </div>

      {/* Product Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 md:gap-8">
        {loading &&
          Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-[20px] bg-[#B8A85D]/40"
            />
          ))}

        {!loading &&
          !error &&
          filtered.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      {error && (
        <div className="mt-6 flex flex-col items-start gap-4 [font-family:var(--font-poppins)] text-[#1C393F]">
          <p>{error}</p>
          <button
            onClick={onRetry}
            className="rounded-full bg-[#1C393F] px-6 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#EEBE20] hover:text-[#1C393F] active:scale-95"
          >
            Muat ulang
          </button>
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <p className="mt-8 [font-family:var(--font-poppins)] text-sm text-[#1C393F]">
          {query
            ? `Tidak ada produk dengan nama “${query}”.`
            : "Belum ada produk."}
        </p>
      )}
    </section>
  )
}
