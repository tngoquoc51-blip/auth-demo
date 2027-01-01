'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

type User = {
  firstName: string
  lastName: string
  email: string
  image: string
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [error, setError] = useState('')

  function logout() {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    router.replace('/login')
  }

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (!token) {
      router.replace('/login')
      return
    }

    fetch('https://dummyjson.com/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) {
          localStorage.removeItem('accessToken')
          router.replace('/login')
          return
        }
        setUser(await res.json())
      })
      .catch(() => setError('Không kết nối được tới máy chủ'))
  }, [router])

  if (error) return <p className="mt-20 text-center text-red-600">{error}</p>
  if (!user) return <p className="mt-20 text-center">Đang tải...</p>

  return (
    <main className="mx-auto mt-20 flex max-w-xs flex-col items-center gap-3">
     <Image src={user.image} alt="Avatar" width={96} height={96} unoptimized />
      <h1 className="text-xl font-bold">
        {user.firstName} {user.lastName}
      </h1>
      <p>{user.email}</p>
      <button onClick={logout} className="border px-4 py-2">
        Đăng xuất
      </button>
    </main>
  )
}