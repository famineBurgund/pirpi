import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
  const { user, logout } = useAuth()
  const location = useLocation()

  // scroll top on route change
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [location.pathname])

  return (
    <div className="page">
      <div className="holo-bg" aria-hidden="true">
        <span className="holo-blob b1" />
        <span className="holo-blob b2" />
        <span className="holo-blob b3" />
        <div className="grid-noise" />
      </div>

      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">INNER&nbsp;COMPASS</span>
        </Link>
        <div className="topbar-meta mono">
          <span>26 OCT / 2026</span>
          <span>VOL. 07</span>
        </div>
        <nav className="topnav">
          <NavLink to="/catalog" className={({ isActive }) => isActive ? 'is-active' : ''}>Каталог</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'is-active' : ''}>О проекте</NavLink>
          {user ? (
            <>
              <NavLink to="/profile" className={({ isActive }) => isActive ? 'topnav-cta is-active' : 'topnav-cta'}>
                {user.name.split(' ')[0]}
              </NavLink>
              <button className="topnav-link-btn" onClick={logout}>Выйти</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Вход</NavLink>
              <NavLink to="/register" className="topnav-cta">Регистрация →</NavLink>
            </>
          )}
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="foot">
        <div className="mono">© INNER COMPASS · сделано с уважением к человеку</div>
        <div className="foot-links mono">
          <Link to="/about">О проекте</Link>
          <Link to="/catalog">Типологии</Link>
          <Link to="/profile">Кабинет</Link>
        </div>
        <div className="foot-stamp mono">XPRMNT / 07</div>
      </footer>
    </div>
  )
}
