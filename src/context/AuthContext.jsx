import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('ic_user')
      if (raw) setUser(JSON.parse(raw))
    } catch {}
  }, [])

  function persist(u) {
    setUser(u)
    if (u) localStorage.setItem('ic_user', JSON.stringify(u))
    else localStorage.removeItem('ic_user')
  }

  function register({ name, email, password }) {
    if (!name || !email || !password) throw new Error('Заполните все поля')
    if (password.length < 6) throw new Error('Пароль должен быть не короче 6 символов')
    const users = JSON.parse(localStorage.getItem('ic_users') || '{}')
    if (users[email]) throw new Error('Такая почта уже зарегистрирована')
    users[email] = { name, email, password }
    localStorage.setItem('ic_users', JSON.stringify(users))
    persist({ name, email })
  }

  function login({ email, password }) {
    const users = JSON.parse(localStorage.getItem('ic_users') || '{}')
    const found = users[email]
    if (!found || found.password !== password) throw new Error('Неверная почта или пароль')
    persist({ name: found.name, email: found.email })
  }

  function logout() {
    persist(null)
  }

  function saveResult(typologyId, result) {
    if (!user) return
    const key = `ic_results_${user.email}`
    const list = JSON.parse(localStorage.getItem(key) || '[]')
    list.unshift({
      typologyId,
      badge: result.badge,
      title: result.title,
      text: result.text,
      date: new Date().toISOString(),
    })
    localStorage.setItem(key, JSON.stringify(list.slice(0, 20)))
  }

  function getResults() {
    if (!user) return []
    const key = `ic_results_${user.email}`
    return JSON.parse(localStorage.getItem(key) || '[]')
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout, saveResult, getResults }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth used outside AuthProvider')
  return ctx
}
