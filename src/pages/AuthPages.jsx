import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Input, Checkbox } from '../components/ui/Field'
import { useAuth } from '../context/AuthContext'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState(null)
  const [remember, setRemember] = useState(true)

  function submit(e) {
    e.preventDefault()
    setError(null)
    try {
      login(form)
      navigate('/profile')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="mono">// вход</div>
        <h2>С возвращением</h2>
        <p className="auth-sub">Войдите, чтобы сохранять историю результатов.</p>
        <form onSubmit={submit} className="auth-form">
          <Input label="Почта" type="email" autoComplete="email"
                 value={form.email}
                 onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Пароль" type="password" autoComplete="current-password"
                 value={form.password}
                 onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Checkbox label="Запомнить меня" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          {error && <div className="ui-form-error">{error}</div>}
          <button type="submit" className="ui-btn ui-btn-primary ui-btn-lg">Войти</button>
        </form>
        <p className="auth-foot">
          Нет аккаунта? <Link to="/register">Зарегистрироваться →</Link>
        </p>
      </div>
    </section>
  )
}

export function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState(null)
  const [agree, setAgree] = useState(false)

  function submit(e) {
    e.preventDefault()
    setError(null)
    if (!agree) { setError('Нужно принять условия'); return }
    try {
      register(form)
      navigate('/profile')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="mono">// регистрация</div>
        <h2>Создайте аккаунт</h2>
        <p className="auth-sub">Бесплатно. Без рекламы. Без рассылок.</p>
        <form onSubmit={submit} className="auth-form">
          <Input label="Имя" autoComplete="name" value={form.name}
                 onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="Почта" type="email" autoComplete="email" value={form.email}
                 onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Пароль (от 6 символов)" type="password" autoComplete="new-password"
                 value={form.password}
                 onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Checkbox label="Принимаю условия использования" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          {error && <div className="ui-form-error">{error}</div>}
          <button type="submit" className="ui-btn ui-btn-primary ui-btn-lg">Зарегистрироваться</button>
        </form>
        <p className="auth-foot">
          Уже есть аккаунт? <Link to="/login">Войти →</Link>
        </p>
      </div>
    </section>
  )
}
