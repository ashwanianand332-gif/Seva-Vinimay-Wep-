"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  email: string
  role: "admin" | "user"
  tier?: "Starter" | "Professional" | "Premium"
  name: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role: "admin" | "user") => boolean
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Demo credentials
  const demoUsers: Record<string, Record<string, { password: string; name: string; tier?: string }>> = {
    user: {
      "premium@user.com": { password: "Premium@123", name: "Premium User", tier: "Premium" },
      "professional@user.com": { password: "Prof@123", name: "Professional User", tier: "Professional" },
      "starter@user.com": { password: "Start@123", name: "Starter User", tier: "Starter" },
    },
    admin: {
      "admin@seva.com": { password: "Admin@2025", name: "Admin" },
    },
  }

  useEffect(() => {
    const savedUser = localStorage.getItem("sevaUser")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = (email: string, password: string, role: "admin" | "user"): boolean => {
    const userCredentials = demoUsers[role]?.[email]

    if (userCredentials && userCredentials.password === password) {
      const newUser: User = {
        email,
        role,
        name: userCredentials.name,
        ...(role === "user" && { tier: userCredentials.tier as "Starter" | "Professional" | "Premium" }),
      }
      setUser(newUser)
      localStorage.setItem("sevaUser", JSON.stringify(newUser))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("sevaUser")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
