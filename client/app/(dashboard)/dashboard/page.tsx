"use client"

import React, { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import {
  ShoppingCart,
  Package,
  Wallet,
  TrendingUp,
  RefreshCw,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Receipt,
} from "lucide-react"

import userData from "@/utils/userData"
import api from "@/lib/api"
import axios from "axios"

// ==============================
// TYPES
// ==============================

interface SalesStatistic {
  totalTransactions: number
  totalItemsSold: number
}

interface IncomeStatistic {
  totalIncome: number
  totalTransactions: number
}

interface PopularProduct {
  productId: number | null
  productName: string
  productImage: string | null
  totalSold: number
  totalRevenue: number
}

interface TransactionItem {
  productId: number
  productName: string
  productImage: string | null
  price: number | string
  quantity: number
  subtotal: number | string
}

interface Transaction {
  saleId: number
  invoiceNumber: string
  createdAt: string
  total: number | string
  items: TransactionItem[]
}

const getToday = () => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date())
}

const formatRupiah = (value: number | string) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

// ==============================
// DASHBOARD
// ==============================

const Dashboard = () => {
  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [salesData, setSalesData] = useState<SalesStatistic>({
    totalTransactions: 0,
    totalItemsSold: 0,
  })

  const [incomeData, setIncomeData] = useState<IncomeStatistic>({
    totalIncome: 0,
    totalTransactions: 0,
  })

  const [popularProducts, setPopularProducts] = useState<PopularProduct[]>([])

  // Riwayat transaksi
  const [transactions, setTransactions] = useState<Transaction[]>([])

  // Expand / collapse detail transaksi
  const [expandedTransactions, setExpandedTransactions] = useState<number[]>([])

  const [today, setToday] = useState("")

  // ==============================
  // FETCH STATISTIC
  // ==============================

  const fetchStatistic = useCallback(async () => {
    try {
      setLoading(true)
      setError("")

      const date = getToday()
      setToday(date)

      const data = userData.get()

      if (!data?.token) {
        router.replace("/")
        return
      }

      const params = {
        startDate: date,
        endDate: date,
      }

      const headers = {
        Authorization: `Bearer ${data.token}`,
      }

      const [sales, income, popular] = await Promise.all([
        api.get("/statistic/sales", {
          headers,
          params,
        }),

        api.get("/statistic/income", {
          headers,
          params,
        }),

        api.get("/statistic/popular-product", {
          headers,
          params,
        }),
      ])

      // ==============================
      // SALES SUMMARY + TRANSACTIONS
      // ==============================

      const salesResult = sales.data.data

      setSalesData({
        totalTransactions: Number(salesResult?.summary?.totalTransactions) || 0,

        totalItemsSold: Number(salesResult?.summary?.totalItemsSold) || 0,
      })

      setTransactions(
        Array.isArray(salesResult?.transactions) ? salesResult.transactions : []
      )

      // ==============================
      // INCOME
      // ==============================

      setIncomeData({
        totalIncome: Number(income.data.data?.totalIncome) || 0,
        totalTransactions: Number(income.data.data?.totalTransactions) || 0,
      })

      // ==============================
      // POPULAR PRODUCTS
      // ==============================

      setPopularProducts(
        Array.isArray(popular.data.data) ? popular.data.data : []
      )
    } catch (err: unknown) {
      console.error("Gagal mengambil statistik:", err)

      setError(
        (axios.isAxiosError(err) &&
          (err.response?.data?.message as string | undefined)) ||
          "Gagal memuat statistik. Silakan coba lagi."
      )
    } finally {
      setLoading(false)
    }
  }, [router])

  useEffect(() => {
    const token = userData.get()?.token

    if (!token) {
      router.replace("/")
      return
    }

    fetchStatistic()
  }, [router, fetchStatistic])

  // ==============================
  // TOGGLE TRANSACTION DETAIL
  // ==============================

  const toggleTransaction = (saleId: number) => {
    setExpandedTransactions((prev) =>
      prev.includes(saleId)
        ? prev.filter((id) => id !== saleId)
        : [...prev, saleId]
    )
  }

  // ==============================
  // RENDER
  // ==============================

  return (
    <div className="min-h-screen w-full min-w-0 bg-gray-50">
      <main className="p-4 sm:p-6 md:p-8">
        {/* HEADER */}

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

            <p className="mt-1 text-sm text-gray-500">
              Ringkasan aktivitas penjualan IndoSwalayan
            </p>
          </div>

          <button
            onClick={fetchStatistic}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh Data
          </button>
        </div>

        {/* DATE */}

        <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
          <span className="font-medium text-gray-700">Periode:</span>

          {today
            ? new Date(`${today}T12:00:00+07:00`).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })
            : "Hari ini"}
        </div>

        {/* ERROR */}

        {error && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
            <div className="flex items-center gap-2 text-sm text-red-600">
              <AlertCircle size={18} />
              {error}
            </div>

            <button
              onClick={fetchStatistic}
              className="text-sm font-semibold text-red-600"
            >
              Coba lagi
            </button>
          </div>
        )}

        {/* STATISTIC CARDS */}

        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {/* TRANSACTIONS */}

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <ShoppingCart size={23} />
              </div>

              <span className="text-xs font-medium text-gray-400">
                HARI INI
              </span>
            </div>

            <p className="text-sm text-gray-500">Total Transaksi</p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {loading
                ? "..."
                : salesData.totalTransactions.toLocaleString("id-ID")}
            </h2>

            <p className="mt-3 text-xs text-gray-400">
              Transaksi berhasil diselesaikan
            </p>
          </div>

          {/* ITEMS SOLD */}

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <Package size={23} />
              </div>

              <span className="text-xs font-medium text-gray-400">
                HARI INI
              </span>
            </div>

            <p className="text-sm text-gray-500">Barang Terjual</p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {loading
                ? "..."
                : salesData.totalItemsSold.toLocaleString("id-ID")}
            </h2>

            <p className="mt-3 text-xs text-gray-400">
              Total kuantitas seluruh produk
            </p>
          </div>

          {/* INCOME */}

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <Wallet size={23} />
              </div>

              <span className="text-xs font-medium text-gray-400">
                HARI INI
              </span>
            </div>

            <p className="text-sm text-gray-500">Total Pendapatan</p>

            <h2 className="mt-2 text-2xl font-bold break-words text-gray-900 sm:text-3xl">
              {loading ? "..." : formatRupiah(incomeData.totalIncome)}
            </h2>

            <p className="mt-3 text-xs text-gray-400">
              Dari transaksi yang telah selesai
            </p>
          </div>
        </div>

        {/* POPULAR PRODUCTS */}

        <section className="mb-8 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 p-6">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp className="text-green-600" size={20} />

                <h2 className="text-lg font-bold text-gray-900">
                  Best Selling Products
                </h2>
              </div>

              <p className="mt-1 text-sm text-gray-400">
                10 produk dengan penjualan tertinggi hari ini
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-6 py-4 font-medium">#</th>
                  <th className="px-6 py-4 font-medium">Produk</th>
                  <th className="px-6 py-4 text-right font-medium">Terjual</th>
                  <th className="px-6 py-4 text-right font-medium">
                    Pendapatan
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-gray-400">
                      Memuat data produk...
                    </td>
                  </tr>
                ) : popularProducts.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-gray-400">
                      Belum ada penjualan produk hari ini.
                    </td>
                  </tr>
                ) : (
                  popularProducts.map((product, index) => (
                    <tr
                      key={`${product.productId ?? product.productName}-${index}`}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 font-semibold text-gray-400">
                        {index + 1}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {product.productImage ? (
                            <img
                              src={product.productImage}
                              alt={product.productName}
                              className="h-11 w-11 rounded-lg border border-gray-100 object-cover"
                            />
                          ) : (
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-gray-400">
                              <Package size={20} />
                            </div>
                          )}

                          <span className="font-medium text-gray-800">
                            {product.productName}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-right font-semibold text-gray-700">
                        {product.totalSold.toLocaleString("id-ID")} pcs
                      </td>

                      <td className="px-6 py-4 text-right text-gray-600">
                        {formatRupiah(product.totalRevenue)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* TRANSACTION HISTORY */}

        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {/* SECTION HEADER */}

          <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-6 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <Receipt size={20} className="text-blue-600" />

                <h2 className="text-lg font-bold text-gray-900">
                  Transaction History
                </h2>
              </div>

              <p className="mt-1 text-sm text-gray-400">
                Riwayat transaksi dan detail produk yang terjual hari ini
              </p>
            </div>

            <span className="w-fit rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
              {transactions.length} Transaksi
            </span>
          </div>

          {/* TRANSACTION LIST */}

          <div className="divide-y divide-gray-100">
            {loading ? (
              <div className="py-16 text-center text-sm text-gray-400">
                Memuat riwayat transaksi...
              </div>
            ) : transactions.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                <ShoppingCart size={35} strokeWidth={1.5} />

                <p className="mt-3 text-sm font-medium">
                  Belum ada transaksi hari ini
                </p>

                <p className="mt-1 text-xs">
                  Transaksi yang berhasil akan muncul di sini.
                </p>
              </div>
            ) : (
              transactions.map((transaction) => {
                const isExpanded = expandedTransactions.includes(
                  transaction.saleId
                )

                return (
                  <div
                    key={transaction.saleId}
                    className="transition hover:bg-gray-50/50"
                  >
                    {/* TRANSACTION HEADER */}

                    <button
                      type="button"
                      onClick={() => toggleTransaction(transaction.saleId)}
                      className="flex w-full flex-col justify-between gap-4 p-5 text-left sm:flex-row sm:items-center sm:px-6"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <Receipt size={21} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-bold text-gray-900">
                            {transaction.invoiceNumber}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            {formatDate(transaction.createdAt)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <div className="text-left sm:text-right">
                          <p className="text-xs text-gray-400">
                            Total Pembayaran
                          </p>

                          <p className="mt-1 font-bold text-gray-900">
                            {formatRupiah(transaction.total)}
                          </p>
                        </div>

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
                          {isExpanded ? (
                            <ChevronUp size={18} />
                          ) : (
                            <ChevronDown size={18} />
                          )}
                        </div>
                      </div>
                    </button>

                    {/* TRANSACTION DETAIL */}

                    {isExpanded && (
                      <div className="border-t border-gray-100 bg-gray-50/70 px-5 py-5 sm:px-6">
                        <p className="mb-4 text-xs font-bold tracking-wider text-gray-500 uppercase">
                          Purchased Products ({transaction.items.length})
                        </p>

                        <div className="space-y-3">
                          {transaction.items.map((item, index) => (
                            <div
                              key={`${transaction.saleId}-${item.productId}-${index}`}
                              className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 sm:gap-4"
                            >
                              {/* PRODUCT IMAGE */}

                              {item.productImage ? (
                                <img
                                  src={item.productImage}
                                  alt={item.productName}
                                  className="h-14 w-14 shrink-0 rounded-lg border border-gray-100 object-cover"
                                />
                              ) : (
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-400">
                                  <Package size={22} />
                                </div>
                              )}

                              {/* PRODUCT INFORMATION */}

                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-gray-800">
                                  {item.productName}
                                </p>

                                <p className="mt-1 text-xs text-gray-400">
                                  {formatRupiah(item.price)} × {item.quantity}{" "}
                                  pcs
                                </p>
                              </div>

                              {/* SUBTOTAL */}

                              <div className="shrink-0 text-right">
                                <p className="text-sm font-bold text-gray-900">
                                  {formatRupiah(item.subtotal)}
                                </p>

                                <p className="mt-1 text-xs text-gray-400">
                                  Subtotal
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* TOTAL */}

                        <div className="mt-4 flex justify-between border-t border-gray-200 pt-4">
                          <span className="text-sm font-medium text-gray-500">
                            Total Transaksi
                          </span>

                          <span className="text-base font-bold text-gray-900">
                            {formatRupiah(transaction.total)}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </div>
        </section>

        {/* FOOTER */}

        <p className="mt-8 text-center text-xs text-gray-400">
          IndoSwalayan POS Dashboard
        </p>
      </main>
    </div>
  )
}

export default Dashboard
