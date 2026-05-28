import { Link, useParams, useNavigate } from 'react-router-dom'
import { TYPOLOGIES } from '../data/typologies'

export default function TypologyDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const data = TYPOLOGIES.find((t) => t.id === id)

  if (!data) {
    return (
      <section className="catalog">
        <div className="empty">
          <p className="mono">// 404</p>
          <h3>Такой типологии у нас нет</h3>
          <Link to="/catalog" className="ui-btn ui-btn-primary ui-btn-md">В каталог</Link>
        </div>
      </section>
    )
  }

  const related = TYPOLOGIES.filter((t) => t.id !== id).slice(0, 3)

  return (
    <section className="typo-page" style={{ '--g0': data.grad[0], '--g1': data.grad[1] }}>
      <div className="typo-head">
        <div className="typo-head-text">
          <Link to="/catalog" className="mono back-link">← каталог</Link>
          <div className="mono">// {data.index} — {data.subtitle.toUpperCase()}</div>
          <h1 className="typo-title">{data.title}</h1>
          <p className="typo-tagline">{data.tagline}</p>
          <div className="typo-meta mono">
            <span>{data.questionsCount} вопросов</span>
            <span>· {data.duration}</span>
            <span>· бесплатно</span>
          </div>
          <div className="typo-cta">
            <button className="ui-btn ui-btn-primary ui-btn-lg" onClick={() => navigate(`/test/${data.id}`)}>
              Пройти тест →
            </button>
            <button className="ui-btn ui-btn-ghost ui-btn-lg" onClick={() => navigate('/catalog')}>
              К другим
            </button>
          </div>
        </div>
        <div className="typo-glyph">
          <div className="typo-glyph-circle">{data.glyph}</div>
        </div>
      </div>

      <div className="typo-body">
        <article className="typo-article">
          <h2>О методике</h2>
          {data.long.map((p, i) => <p key={i}>{p}</p>)}
        </article>
        <aside className="typo-side">
          <div className="side-card">
            <div className="mono">// факты</div>
            <ul>
              {data.facts.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
          <div className="side-card">
            <div className="mono">// теги</div>
            <div className="typo-tags">
              {data.tags.map((t) => <span key={t} className="tag-pill">{t}</span>)}
            </div>
          </div>
        </aside>
      </div>

      {data.criteria && (
        <div className="typo-block">
          <div className="typo-block-head">
            <span className="mono">// критерии</span>
            <h2>{data.criteriaTitle}</h2>
          </div>
          <div className="criteria-grid">
            {data.criteria.map((c, i) => (
              <div className="criteria-item" key={i}>
                <div className="criteria-num mono">{String(i + 1).padStart(2, '0')}</div>
                <h4>{c.name}</h4>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.types && (
        <div className="typo-block">
          <div className="typo-block-head">
            <span className="mono">// расшифровка</span>
            <h2>{data.typesTitle}</h2>
          </div>
          <div className="types-grid">
            {data.types.map((t) => (
              <div className="type-card" key={t.code}>
                <div className="type-code">{t.code}</div>
                <div className="type-body">
                  <h4>{t.name}</h4>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="typo-related">
        <h3>Похожие методики</h3>
        <div className="related-grid">
          {related.map((t) => (
            <Link key={t.id} to={`/typology/${t.id}`} className="related-item"
                  style={{ '--g0': t.grad[0], '--g1': t.grad[1] }}>
              <div className="mono">// {t.index}</div>
              <h4>{t.title}</h4>
              <p>{t.subtitle}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
