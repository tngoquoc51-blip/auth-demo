'use client'
import { useEffect, useState } from 'react'

type Product = { id: number; title: string; price: number; thumbnail: string }

const LIMIT = 12

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const skip = (page - 1) * LIMIT
    const url = query
      ? `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=${LIMIT}&skip=${skip}`
      : `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`

    async function load() {
      setLoading(true)
      setError('')
      try {
        const res = await fetch(url, { signal: controller.signal })
        if (!res.ok) throw new Error()
        const data = await res.json()
        setProducts(data.products)
        setTotal(data.total)
      } catch {
        if (!controller.signal.aborted) setError('Không tải được sản phẩm')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [page, query])

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setQuery(String(form.get('q')).trim())
    setPage(1)
  }

  const totalPages = Math.max(1, Math.ceil(total / LIMIT))

  return (
    <main className="mx-auto max-w-4xl p-6">
      <form onSubmit={handleSearch} className="mb-6 flex gap-2">
        <input name="q" placeholder="Tìm sản phẩm..." className="flex-1 border p-2" />
        <button className="border px-4">Tìm</button>
      </form>

      {error ? (
        <p className="text-red-600">{error}</p>
      ) : loading ? (
        <p>Đang tải...</p>
      ) : products.length === 0 ? (
        <p>Không có sản phẩm phù hợp</p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.map((p) => (
            <li key={p.id} className="border p-3">
              <img src={p.thumbnail} alt={p.title} className="aspect-square w-full object-contain" />
              <h2 className="font-bold">{p.title}</h2>
              <p>${p.price}</p>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex items-center justify-center gap-4">
        <button onClick={() => setPage(page - 1)} disabled={page === 1} className="border px-3 py-1 disabled:opacity-40">
          Trước
        </button>
        <span>{page} / {totalPages}</span>
        <button onClick={() => setPage(page + 1)} disabled={page >= totalPages} className="border px-3 py-1 disabled:opacity-40">
          Sau
        </button>
      </div>
    </main>
  )
}