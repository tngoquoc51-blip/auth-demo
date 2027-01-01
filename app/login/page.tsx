'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const form = new FormData(e.currentTarget)

    try {
      const res = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: form.get('username'),
          password: form.get('password'),
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message)

      localStorage.setItem('accessToken', data.accessToken)
      localStorage.setItem('refreshToken', data.refreshToken)
      router.push('/profile')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đăng nhập thất bại')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-20 flex max-w-xs flex-col gap-3">
      <h1 className="text-center text-xl font-bold">Đăng nhập</h1>
      <input name="username" placeholder="Username" required className="border p-2" />
      <input name="password" type="password" placeholder="Password" required className="border p-2" />
      <button disabled={loading} className="border p-2">
        {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
      </button>
      {error && <p className="text-red-600">{error}</p>}
    </form>
  )
}