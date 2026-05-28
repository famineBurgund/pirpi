import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { TYPOLOGIES, computeResult } from '../data/typologies'

export default function ResultPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const data = TYPOLOGIES.find((t) => t.id === id)
  // If user navigates here directly without state, redirect them to the test
  const state = location.state
  if (!data) return null
  if (!state || !state.result) {
    return (
      <section className="catalog">
        <div className="empty">
          <p className="mono">// нет данных</p>
          <h3>Сначала пройдите тест</h3>
          <button className="ui-btn ui-btn-primary ui-btn-md" onClick={() => navigate(`/test/${id}`)}>
            К тесту
          </button>
        </div>
      </section>
    )
  }

  const { result } = state

  return (
    <section className="result-page" style={{ '--g0': data.grad[0], '--g1': data.grad[1] }}>
      <div className="result-head mono">// результат · {data.title}</div>
      <div className="result-card">
        <div className="result-badge">{result.badge}</div>
        <h1 className="result-title">{result.title}</h1>
        <p className="result-text">{result.text}</p>

        {result.scores && (
          <div className="result-scores">
            {Object.entries(result.scores).map(([k, v]) => (
              <div key={k} className="score-row">
                <span>{k}</span>
                <div className="score-bar"><div className="score-fill" style={{ width: `${(v / (result.scoreMax || 8)) * 100}%` }} /></div>
                <span className="mono">{v}/{result.scoreMax || 8}</span>
              </div>
            ))}
          </div>
        )}

        <div className="result-actions">
          <button className="ui-btn ui-btn-primary ui-btn-lg" onClick={() => navigate('/catalog')}>
            Другие тесты
          </button>
          <button className="ui-btn ui-btn-ghost ui-btn-lg" onClick={() => navigate(`/test/${id}`)}>
            Пройти заново
          </button>
          <Link to="/profile" className="ui-btn ui-btn-ghost ui-btn-lg">В кабинет</Link>
        </div>
      </div>
    </section>
  )
}
