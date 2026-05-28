import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { TYPOLOGIES } from '../data/typologies'
import { Input, Checkbox } from '../components/ui/Field'

const ALL_TAGS = Array.from(new Set(TYPOLOGIES.flatMap((t) => t.tags)))

export default function CatalogPage() {
  const [query, setQuery] = useState('')
  const [tags, setTags] = useState([])
  const [sort, setSort] = useState('default')

  const list = useMemo(() => {
    let r = [...TYPOLOGIES]
    const q = query.trim().toLowerCase()
    if (q) {
      r = r.filter((t) =>
        (t.title + ' ' + t.subtitle + ' ' + t.description).toLowerCase().includes(q)
      )
    }
    if (tags.length) {
      r = r.filter((t) => tags.every((tg) => t.tags.includes(tg)))
    }
    if (sort === 'alpha') r.sort((a, b) => a.title.localeCompare(b.title))
    if (sort === 'short') r.sort((a, b) => parseInt(a.duration) - parseInt(b.duration))
    return r
  }, [query, tags, sort])

  function toggleTag(t) {
    setTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))
  }

  return (
    <section className="catalog">
      <div className="section-head section-head-center">
        <span className="mono">// КАТАЛОГ — 04 МЕТОДИКИ</span>
        <h2 className="section-title">
          <span className="title-stroke">ВЫБЕРИТЕ</span>
          <span className="title-fill holo">ТИПОЛОГИЮ</span>
        </h2>
      </div>

      <div className="catalog-controls">
        <Input
          placeholder="Поиск по названию или описанию…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div className="filter-tags">
          {ALL_TAGS.map((t) => (
            <button
              key={t}
              type="button"
              className={`filter-chip ${tags.includes(t) ? 'is-active' : ''}`}
              onClick={() => toggleTag(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="filter-sort">
          <label className="mono">сортировка</label>
          <select className="ui-input ui-input-inline" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">по умолчанию</option>
            <option value="alpha">по алфавиту</option>
            <option value="short">сначала короткие</option>
          </select>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="empty">
          <p className="mono">// ничего не нашлось</p>
          <h3>Попробуйте сбросить фильтры</h3>
          <button className="ui-btn ui-btn-primary ui-btn-md" onClick={() => { setQuery(''); setTags([]); setSort('default') }}>
            Сбросить
          </button>
        </div>
      ) : (
        <div className="catalog-grid">
          {list.map((t) => (
            <Link key={t.id} to={`/typology/${t.id}`} className="catalog-item"
                  style={{ '--g0': t.grad[0], '--g1': t.grad[1] }}>
              <div className="catalog-item-num mono">// {t.index}</div>
              <div className="catalog-item-glyph">{t.glyph}</div>
              <h3>{t.title}</h3>
              <p className="catalog-item-sub">{t.subtitle}</p>
              <p className="catalog-item-desc">{t.description}</p>
              <div className="catalog-item-meta mono">
                <span>{t.questionsCount} вопросов</span>
                <span>· {t.duration}</span>
              </div>
              <div className="catalog-item-tags">
                {t.tags.map((tg) => <span key={tg} className="tag-pill">{tg}</span>)}
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
