import { createContext, useContext, useState } from 'react'

// Mock credentials (no backend needed)
const MOCK_USER = { email: 'admin@nexus.io', password: 'admin123' }

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Persist across page refreshes via sessionStorage
    const saved = sessionStorage.getItem('nexus_user')
    return saved ? JSON.parse(saved) : null
  })

  const login = (email, password) => {
    if (email === MOCK_USER.email && password === MOCK_USER.password) {
      const userData = { email, name: 'Alex Rivera', role: 'Super Admin', avatar: 'AR' }
      setUser(userData)
      sessionStorage.setItem('nexus_user', JSON.stringify(userData))
      return { success: true }
    }
    return { success: false, error: 'Invalid credentials. Use admin@nexus.io / admin123' }
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem('nexus_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
