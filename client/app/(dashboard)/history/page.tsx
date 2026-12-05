"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  CalendarDays,
  Wallet,
  Receipt,
  Package,
  TrendingUp,
  RefreshCw,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  Search,
} from "lucide-react"

import userData from "@/utils/userData"
import api from "@/lib/api"
import axios from "axios"

// ========================================
// TYPES
// ========================================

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

interface SalesSummary {
  totalTransactions: number
  totalItemsSold: number
}

interface IncomeSummary {
  totalIncome: number
  totalTransactions: number
}

// ========================================
// HELPERS
// ========================================

const getToday = () => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date())
}

const getStartOfMonth = () => `${getToday().slice(0, 7)}-01`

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

const formatPeriod = (start: string, end: string) => {
  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }

  const format = (date: string) =>
    new Date(`${date}T12:00:00Z`).toLocaleDateString("id-ID", options)

  if (start === end) return format(start)

  return `${format(start)} - ${format(end)}`
}

// ========================================
// COMPONENT
// ========================================

export default function SalesReportPage() {
  const router = useRouter()

  const [startDate, setStartDate] = useState(getStartOfMonth)
  const [endDate, setEndDate] = useState(getToday)

  const [appliedStart, setAppliedStart] = useState(getStartOfMonth)
  const [appliedEnd, setAppliedEnd] = useState(getToday)

  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [error, setError] = useState("")

  const [summary, setSummary] = useState<SalesSummary>({
    totalTransactions: 0,
    totalItemsSold: 0,
  })

  const [income, setIncome] = useState<IncomeSummary>({
    totalIncome: 0,
    totalTransactions: 0,
  })

  const [transactions, setTransactions] = useState<Transaction[]>([])

  const [expanded, setExpanded] = useState<number[]>([])

  // ========================================
  // FETCH REPORT
  // ========================================

  const fetchReport = useCallback(
    async (start: string, end: string, initial = false) => {
      try {
        setLoading(true)
        setError("")

        const user = userData.get()

        if (!user?.token) {
          router.replace("/")
          return
        }

        const headers = {
          Authorization: `Bearer ${user.token}`,
        }

        const params = {
          startDate: start,
          endDate: end,
        }

        const [salesRes, incomeRes] = await Promise.allSettled([
          api.get("/statistic/sales", {
            headers,
            params,
          }),

          api.get("/statistic/income", {
            headers,
            params,
          }),
        ])

        // Sales summary + transaction history
        if (salesRes.status === "fulfilled") {
          const salesData = salesRes.value.data.data

          setSummary({
            totalTransactions:
              Number(salesData?.summary?.totalTransactions) || 0,

            totalItemsSold: Number(salesData?.summary?.totalItemsSold) || 0,
          })

          setTransactions(
            Array.isArray(salesData?.transactions) ? salesData.transactions : []
          )
        } else {
          throw salesRes.reason
        }

        // Income (opsional: jangan gagalkan riwayat transaksi jika ini error)
        if (incomeRes.status === "fulfilled") {
          const incomeData = incomeRes.value.data.data

          setIncome({
            totalIncome: Number(incomeData?.totalIncome) || 0,
            totalTransactions: Number(incomeData?.totalTransactions) || 0,
          })
        }

        setAppliedStart(start)
        setAppliedEnd(end)
        setExpanded([])
      } catch (err: unknown) {
        console.error("Sales report error:", err)

        setError(
          (axios.isAxiosError(err) &&
            (err.response?.data?.message as string | undefined)) ||
            "Gagal mengambil laporan penjualan."
        )
      } finally {
        setLoading(false)

        if (initial) {
          setInitialLoading(false)
        }
      }
    },
    [router]
  )

  // ========================================
  // INITIAL FETCH
  // ========================================

  useEffect(() => {
    if (!userData.get()?.token) {
      router.replace("/")
      return
    }

    const today = getToday()
    const firstDay = `${today.slice(0, 7)}-01`
    let cancelled = false

    queueMicrotask(() => {
      if (cancelled) return

      fetchReport(firstDay, today, true)
    })

    return () => {
      cancelled = true
    }
  }, [fetchReport, router])

  // ========================================
  // APPLY FILTER
  // ========================================

  const handleFilter = () => {
    if (!startDate || !endDate) {
      setError("Silakan pilih tanggal terlebih dahulu.")
      return
    }

    if (startDate > endDate) {
      setError("Tanggal mulai tidak boleh melebihi tanggal akhir.")
      return
    }

    fetchReport(startDate, endDate)
  }

  // ========================================
  // PRESET FILTER
  // ========================================

  const applyToday = () => {
    const today = getToday()

    setStartDate(today)
    setEndDate(today)

    fetchReport(today, today)
  }

  const applyThisMonth = () => {
    const today = getToday()
    const firstDay = `${today.slice(0, 7)}-01`

    setStartDate(firstDay)
    setEndDate(today)

    fetchReport(firstDay, today)
  }

  // ========================================
  // TRANSACTION EXPAND
  // ========================================

  const toggleTransaction = (id: number) => {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  // ========================================
  // CALCULATIONS
  // ========================================

  const averageTransaction =
    income.totalTransactions > 0
      ? income.totalIncome / income.totalTransactions
      : 0

  const hasTransactions = transactions.length > 0

  // ========================================
  // UI
  // ========================================

  return (
    <div className="min-h-screen w-full min-w-0 bg-gray-50">
      <main className="space-y-7 p-4 sm:p-6 md:p-8">
        {/* HEADER */}

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Sales Report</h1>

            <p className="mt-1 text-sm text-gray-500">
              Pantau transaksi dan pendapatan IndoSwalayan
            </p>
          </div>

          <button
            onClick={() => fetchReport(appliedStart, appliedEnd)}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* DATE FILTER */}

        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <CalendarDays size={20} className="text-gray-700" />

            <h2 className="font-bold text-gray-900">
              Filter Transaction Period
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-[1fr_1fr_auto]">
            <div>
              <label
                htmlFor="startDate"
                className="mb-2 block text-sm font-medium text-gray-600"
              >
                Start Date
              </label>

              <input
                id="startDate"
                type="date"
                value={startDate}
                max={getToday()}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 transition outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-100"
              />
            </div>

            <div>
              <label
                htmlFor="endDate"
                className="mb-2 block text-sm font-medium text-gray-600"
              >
                End Date
              </label>

              <input
                id="endDate"
                type="date"
                value={endDate}
                min={startDate}
                max={getToday()}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 transition outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-100"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={handleFilter}
                disabled={loading || !startDate || !endDate}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-700 disabled:opacity-50 xl:w-auto"
              >
                <Search size={17} />
                Apply Filter
              </button>
            </div>
          </div>

          {/* QUICK FILTER */}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs text-gray-400">Quick filter:</span>

            <button
              onClick={applyToday}
              disabled={loading}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50"
            >
              Today
            </button>

            <button
              onClick={applyThisMonth}
              disabled={loading}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50"
            >
              This Month
            </button>
          </div>

          <p className="mt-4 text-xs text-gray-400">
            Showing report: {formatPeriod(appliedStart, appliedEnd)}
          </p>
        </section>

        {/* ERROR */}

        {error && (
          <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            <AlertCircle size={19} />
            {error}
          </div>
        )}

        {/* SUMMARY */}

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-gray-900">Sales Overview</h2>

            <span className="text-xs text-gray-400">Selected period</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {/* INCOME */}

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="rounded-xl bg-green-50 p-3 text-green-600">
                  <Wallet size={22} />
                </div>
                <TrendingUp size={18} className="text-green-500" />
              </div>

              <p className="text-sm text-gray-500">Total Income</p>

              <h3 className="mt-2 text-2xl font-bold break-words text-gray-900">
                {loading ? "..." : formatRupiah(income.totalIncome)}
              </h3>

              <p className="mt-2 text-xs text-gray-400">
                Total pendapatan transaksi selesai
              </p>
            </div>

            {/* TRANSACTIONS */}

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Receipt size={22} />
                </div>
              </div>

              <p className="text-sm text-gray-500">Total Transactions</p>

              <h3 className="mt-2 text-3xl font-bold text-gray-900">
                {loading
                  ? "..."
                  : summary.totalTransactions.toLocaleString("id-ID")}
              </h3>

              <p className="mt-2 text-xs text-gray-400">Transaksi berhasil</p>
            </div>

            {/* ITEMS SOLD */}

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                  <Package size={22} />
                </div>
              </div>

              <p className="text-sm text-gray-500">Items Sold</p>

              <h3 className="mt-2 text-3xl font-bold text-gray-900">
                {loading
                  ? "..."
                  : summary.totalItemsSold.toLocaleString("id-ID")}
              </h3>

              <p className="mt-2 text-xs text-gray-400">
                Total kuantitas barang terjual
              </p>
            </div>

            {/* AVERAGE */}

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                  <ShoppingBag size={22} />
                </div>
              </div>

              <p className="text-sm text-gray-500">Average Transaction</p>

              <h3 className="mt-2 text-2xl font-bold break-words text-gray-900">
                {loading ? "..." : formatRupiah(averageTransaction)}
              </h3>

              <p className="mt-2 text-xs text-gray-400">
                Rata-rata nilai transaksi
              </p>
            </div>
          </div>
        </section>

        {/* TRANSACTION HISTORY */}

        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {/* HEADER */}

          <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <div className="flex items-center gap-2">
                <Receipt size={20} className="text-gray-700" />

                <h2 className="text-lg font-bold text-gray-900">
                  Transaction History
                </h2>
              </div>

              <p className="mt-1 text-sm text-gray-400">
                Semua transaksi dalam periode yang dipilih
              </p>
            </div>

            <span className="w-fit rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600">
              {transactions.length} Transactions
            </span>
          </div>

          {/* TRANSACTION LIST */}

          <div className="divide-y divide-gray-100">
            {loading || initialLoading ? (
              <div className="py-16 text-center text-sm text-gray-400">
                <RefreshCw size={22} className="mx-auto mb-3 animate-spin" />
                Memuat laporan transaksi...
              </div>
            ) : !hasTransactions ? (
              <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                <div className="mb-4 rounded-2xl bg-gray-100 p-4 text-gray-400">
                  <ShoppingBag size={32} />
                </div>

                <h3 className="font-semibold text-gray-800">
                  No Transactions Found
                </h3>

                <p className="mt-2 max-w-sm text-sm text-gray-400">
                  Tidak ada transaksi yang ditemukan pada periode{" "}
                  {formatPeriod(appliedStart, appliedEnd)}.
                </p>
              </div>
            ) : (
              transactions.map((transaction) => {
                const isExpanded = expanded.includes(transaction.saleId)

                return (
                  <div key={transaction.saleId}>
                    {/* TRANSACTION HEADER */}

                    <button
                      type="button"
                      onClick={() => toggleTransaction(transaction.saleId)}
                      className="flex w-full flex-col justify-between gap-4 p-5 text-left transition hover:bg-gray-50 sm:flex-row sm:items-center sm:px-6"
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

                          <p className="mt-1 text-xs text-gray-400">
                            {transaction.items?.length ?? 0} jenis produk
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <div className="text-left sm:text-right">
                          <p className="text-xs text-gray-400">
                            Transaction Total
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
                          Purchased Products
                        </p>

                        <div className="space-y-3">
                          {transaction.items?.map((item, index) => (
                            <div
                              key={`${transaction.saleId}-${item.productId}-${index}`}
                              className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 sm:gap-4"
                            >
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

                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-gray-800">
                                  {item.productName}
                                </p>

                                <p className="mt-1 text-xs text-gray-400">
                                  {formatRupiah(item.price)} × {item.quantity}{" "}
                                  pcs
                                </p>
                              </div>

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

                        <div className="mt-4 flex justify-between border-t border-gray-200 pt-4">
                          <span className="text-sm font-medium text-gray-500">
                            Transaction Total
                          </span>

                          <span className="font-bold text-gray-900">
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

          {/* FOOTER */}

          {!loading && hasTransactions && (
            <div className="border-t border-gray-100 bg-gray-50 px-5 py-4 sm:px-6">
              <p className="text-xs text-gray-400">
                Showing {transactions.length} transactions for the selected
                period.
              </p>
            </div>
          )}
        </section>

        {/* FOOTER */}

        <p className="pb-4 text-center text-xs text-gray-400">
          IndoSwalayan POS · Sales & Transaction Report
        </p>
      </main>
    </div>
  )
}
