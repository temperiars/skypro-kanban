import { useState } from 'react'
import { AuthContext } from './AuthContext'
import { signIn as apiSignIn, signUp as apiSignUp } from '../services/auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const userInfo = localStorage.getItem('userInfo')
      return userInfo ? JSON.parse(userInfo) : null
    } catch {
      localStorage.removeItem('userInfo')
      return null
    }
  })

  const signIn = async (userData) => {
    const data = await apiSignIn(userData)
    localStorage.setItem('userInfo', JSON.stringify(data))
    setUser(data)
    return data
  }

  const signUp = async (userData) => apiSignUp(userData)

  const signOut = () => {
    localStorage.removeItem('userInfo')
    setUser(null)
  }

  const isAuth = Boolean(user)

  return (
    <AuthContext.Provider value={{ isAuth, user, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}