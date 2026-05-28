export default function TypologyCard({ data, isActive }) {
  const grad = `linear-gradient(135deg, ${data.grad[0]}, ${data.grad[1]})`
  return (
    <article
      className={`typology-card ${isActive ? 'is-active' : ''}`}
      style={{
        '--grad': grad,
        '--g0': data.grad[0],
        '--g1': data.grad[1],
      }}
    >
      <div className="card-corner card-corner-tl">
        <span className="mono">// {data.index}</span>
      </div>
      <div className="card-corner card-corner-tr">
        <span className="mono">{data.subtitle}</span>
      </div>

      <div className="card-glyph" aria-hidden="true">
        <div className="card-glyph-inner">{data.glyph}</div>
      </div>

      <div className="card-body">
        <h3 className="card-title">{data.title}</h3>
        <div className="card-divider" />
        <p className="card-text">{data.description}</p>
        <ul className="card-facts">
          {data.facts.map((f) => (
            <li key={f}>
              <span className="dot" /> {f}
            </li>
          ))}
        </ul>
        <button className="card-cta" type="button">
          <span>ПРОЙТИ ТЕСТ</span>
          <span aria-hidden="true" className="card-cta-arrow">→</span>
        </button>
      </div>

      <div className="card-corner card-corner-bl">
        <span className="mono">XPRMNT / 2025</span>
      </div>
    </article>
  )
}
