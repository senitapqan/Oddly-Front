"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react"
import { useRouter } from "next/navigation"
import { apiGet, apiPost, ApiError } from "@/lib/api"
import type { AuthResponse, User } from "@/lib/types"

interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
  login: (identifier: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  updateUser: (user: User) => void
}

interface RegisterData {
  email: string
  phone_number: string
  name?: string
  password: string
  role: "RESTAURANT" | "FARMER"
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const stored = localStorage.getItem("token")
    if (!stored) {
      setLoading(false)
      return
    }
    setToken(stored)
    apiGet<User>("/auth/me")
      .then((u) => {
        setUser(u)
        setToken(stored)
      })
      .catch(() => {
        localStorage.removeItem("token")
        setToken(null)
      })
      .finally(() => setLoading(false))
  }, [])

  const login = useCallback(
    async (identifier: string, password: string) => {
      try {
        const res = await apiPost<AuthResponse>("/auth/login", {
          identifier,
          password,
        })
        localStorage.setItem("token", res.access_token)
        setToken(res.access_token)
        setUser(res.user)
        router.push("/dashboard")
      } catch (err) {
        if (err instanceof ApiError && err.detail.toLowerCase().includes("not verified")) {
          router.push(`/verify?email=${encodeURIComponent(identifier)}`)
          return
        }
        throw err
      }
    },
    [router],
  )

  const register = useCallback(
    async (data: RegisterData) => {
      const res = await apiPost<AuthResponse>("/auth/register", data)
      localStorage.setItem("token", res.access_token)
      setToken(res.access_token)
      setUser(res.user)
      router.push(`/verify?email=${encodeURIComponent(data.email)}`)
    },
    [router],
  )

  const logout = useCallback(() => {
    localStorage.removeItem("token")
    setToken(null)
    setUser(null)
    router.push("/")
  }, [router])

  const updateUser = useCallback((u: User) => {
    setUser(u)
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
