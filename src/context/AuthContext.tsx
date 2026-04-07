import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import type { User } from '@/types'
import { store } from '@/data/store'
import { generateId } from '@tao/shared'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (username: string, password: string) => { success: boolean; error?: string }
  register: (data: { username: string; email: string; password: string; displayName: string }) => { success: boolean; error?: string }
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const userId = store.getCurrentUserId()
    if (userId) {
      const u = store.getUser(userId)
      if (u) setUser(u)
    }
  }, [])

  const login = useCallback((username: string, password: string) => {
    const u = store.getUserByUsername(username)
    if (!u) return { success: false, error: '用户不存在' }
    if (u.password !== password) return { success: false, error: '密码错误' }
    u.lastActiveAt = new Date().toISOString()
    store.saveUser(u)
    store.setCurrentUserId(u.id)
    setUser(u)
    return { success: true }
  }, [])

  const register = useCallback((data: { username: string; email: string; password: string; displayName: string }) => {
    if (store.getUserByUsername(data.username)) {
      return { success: false, error: '用户名已被使用' }
    }
    const existing = store.getUsers().find(u => u.email === data.email)
    if (existing) return { success: false, error: '邮箱已被注册' }

    const newUser: User = {
      id: generateId(),
      username: data.username,
      email: data.email,
      password: data.password,
      displayName: data.displayName,
      avatar: '',
      bio: '',
      role: 'user',
      reputation: 0,
      badges: [],
      joinedAt: new Date().toISOString(),
      lastActiveAt: new Date().toISOString(),
      threadCount: 0,
      replyCount: 0,
      voteCount: 0,
    }
    store.saveUser(newUser)
    store.setCurrentUserId(newUser.id)
    setUser(newUser)
    return { success: true }
  }, [])

  const logout = useCallback(() => {
    store.setCurrentUserId(null)
    setUser(null)
  }, [])

  const updateProfile = useCallback((updates: Partial<User>) => {
    if (!user) return
    const updated = { ...user, ...updates }
    store.saveUser(updated)
    setUser(updated)
  }, [user])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
