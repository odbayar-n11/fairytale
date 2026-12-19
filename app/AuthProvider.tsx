"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"

// server messages shown to the user in Mongolian
const ERRORS: Record<string, string> = {
  "login denied": "Имэйл эсвэл нууц үг буруу байна",
  "email already used": "Энэ имэйл аль хэдийн бүртгэлтэй байна",
  "username, email and password are required": "Нэр, имэйл, нууц үгээ бөглөнө үү",
  "email and password are required": "Имэйл, нууц үгээ бөглөнө үү",
}

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

type User = { _id: string; username: string; email: string }

type AuthContextType = {
  user: User | null
  token: string | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (username: string, email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

// when the token stops working (the "exp" written inside the JWT), in ms
const expiresAt = (token: string) => {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")
    return JSON.parse(atob(payload)).exp * 1000
  } catch {
    return 0
  }
}

// token is kept in a cookie so proxy.ts (middleware) can read it on the server too;
// the cookie lives exactly as long as the token
const saveToken = (token: string) => {
  const seconds = Math.max(0, Math.floor((expiresAt(token) - Date.now()) / 1000))
  document.cookie = `token=${token}; path=/; max-age=${seconds}; samesite=lax`
}
const readToken = () => document.cookie.match(/(?:^|; )token=([^;]*)/)?.[1] ?? null
const clearToken = () => {
  document.cookie = "token=; path=/; max-age=0"
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // forget the user and go to the login page
  const logout = useCallback(() => {
    clearToken()
    setToken(null)
    setUser(null)
    router.replace("/login")
    router.refresh()
  }, [router])

  // on page load: if there is a token, ask the backend who we are
  useEffect(() => {
    const loadUser = async () => {
      const saved = readToken()
      if (saved) {
        try {
          if (expiresAt(saved) <= Date.now()) throw new Error()
          const res = await fetch(`${API_URL}/me`, { headers: { Authorization: `Bearer ${saved}` } })
          if (!res.ok) throw new Error()
          setUser(await res.json())
          setToken(saved)
        } catch {
          // expired or rejected token -> login page
          logout()
        }
      }
      setLoading(false)
    }
    loadUser()
  }, [logout])

  // the moment the token expires -> login page
  // (also checked when you come back to the tab, since timers pause while the computer sleeps)
  useEffect(() => {
    if (!token) return
    const check = () => {
      if (Date.now() >= expiresAt(token)) logout()
    }
    const timer = setTimeout(check, Math.max(0, expiresAt(token) - Date.now()) + 500)
    window.addEventListener("focus", check)
    document.addEventListener("visibilitychange", check)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("focus", check)
      document.removeEventListener("visibilitychange", check)
    }
  }, [token, logout])

  const authRequest = async (path: string, body: object) => {
    const res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).catch(() => {
      throw new Error("Сервертэй холбогдож чадсангүй")
    })
    const data = await res.json()
    if (!res.ok) throw new Error(ERRORS[data.message] || "Алдаа гарлаа")

    saveToken(data.token)
    setToken(data.token)
    setUser(data.user)
    router.push("/")
    router.refresh()
  }

  const login = (email: string, password: string) => authRequest("/login", { email, password })

  const signup = (username: string, email: string, password: string) =>
    authRequest("/signup", { username, email, password })

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used inside AuthProvider")
  return context
}
