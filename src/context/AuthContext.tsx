import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

const AUTH_KEY = 'beisbol_auth'

interface AuthContextType {
  isAuthenticated: boolean
  login: (email: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(AUTH_KEY)
    setIsAuthenticated(!!saved)
  }, [])

  const login = (email: string) => {
    localStorage.setItem(AUTH_KEY, email)
    setIsAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem(AUTH_KEY)
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
