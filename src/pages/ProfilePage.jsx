import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { TYPOLOGIES } from '../data/typologies'

export default function ProfilePage() {
  const { user, getResults, logout } = useAuth()
  if (!user) return <Navigate to="/login" replace />

  const results = getResults()

  return (
    <section className="profile-page">
      <div className="section-head">
        <span className="mono">// личный кабинет</span>
        <h2 className="section-title">
          <span className="title-stroke">ВАШ</span>
          <span className="title-fill holo">ПРОФИЛЬ</span>
        </h2>
      </div>

      <div className="profile-card">
        <div>
          <div className="mono">// пользователь</div>
          <h3>{user.name}</h3>
          <p className="profile-email">{user.email}</p>
        </div>
        <button className="ui-btn ui-btn-ghost ui-btn-md" onClick={logout}>Выйти</button>
      </div>

      <div className="profile-section">
        <div className="profile-section-head">
          <h3>История результатов</h3>
          <span className="mono">{results.length} запис(ей)</span>
        </div>

        {results.length === 0 ? (
          <div className="empty">
            <p className="mono">// история пуста</p>
            <h3>Вы ещё не проходили тесты</h3>
            <Link to="/catalog" className="ui-btn ui-btn-primary ui-btn-md">В каталог</Link>
          </div>
        ) : (
          <ul className="result-list">
            {results.map((r, i) => {
              const t = TYPOLOGIES.find((x) => x.id === r.typologyId)
              return (
                <li key={i} className="result-item" style={t ? { '--g0': t.grad[0], '--g1': t.grad[1] } : {}}>
                  <div className="result-item-badge">{r.badge}</div>
                  <div className="result-item-body">
                    <div className="mono">// {t?.title || r.typologyId} · {new Date(r.date).toLocaleString('ru-RU')}</div>
                    <h4>{r.title}</h4>
                    <p>{r.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
