import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import NavigationWheel from '../components/NavigationWheel'
import TypologyCard from '../components/TypologyCard'
import SmartCTA from '../components/SmartCTA'
import { TYPOLOGIES } from '../data/typologies'

export default function HomePage() {
  const [active, setActive] = useState('mbti')
  const current = useMemo(() => TYPOLOGIES.find((t) => t.id === active), [active])
  const navigate = useNavigate()

  return (
    <>
      <section className="hero">
        <div className="hero-marks" aria-hidden="true">
          <span className="x-mark m1" />
          <span className="x-mark m2" />
          <span className="dot-grid" />
        </div>

        <div className="hero-text">
          <div className="hero-eyebrow mono">// 01 — IRIDESCENT SELF</div>
          <h1 className="hero-title">
            <span className="title-stroke">FOUR</span>
            <span className="title-fill">MIRRORS</span>
            <span className="title-stroke">ONE</span>
            <span className="title-fill holo">YOU</span>
          </h1>
          <p className="hero-lead">
            МБТИ, Большая пятёрка, эннеаграмма и соционика — четыре языка,
            на которых психология говорит о человеке. Мы собрали их в одно
            место, чтобы вы могли услышать себя сразу с нескольких сторон.
          </p>
          <div className="hero-meta">
            <div><strong>240K+</strong><span>пройденных тестов</span></div>
            <div><strong>04</strong><span>научных подхода</span></div>
            <div><strong>00₽</strong><span>за базовый профиль</span></div>
          </div>
        </div>

        <div className="hero-wheel" id="wheel">
          <div className="wheel-stamp mono">
            <div>03 / OCT</div>
            <div>HOLO·NAV</div>
          </div>
          <NavigationWheel
            active={active}
            onSelect={(id) => { setActive(id); navigate(`/typology/${id}`) }}
          />
          <div className="wheel-stamp wheel-stamp-bl mono">
            <div>XPRMNT</div>
            <div>v 0.7</div>
          </div>
        </div>
      </section>

      <section className="detail">
        <div className="section-head">
          <span className="mono">// 02 — DEEP DIVE</span>
          <h2 className="section-title">
            <span className="title-stroke">ВЫБРАННАЯ</span>
            <span className="title-fill holo">МОДЕЛЬ</span>
          </h2>
        </div>
        <div className="detail-inner" key={current.id}>
          <TypologyCard data={current} isActive />
          <aside className="detail-quote">
            <div className="quote-tag mono">// MANIFESTO</div>
            <p>
              «Узнать себя — не значит наклеить ярлык. Это значит услышать,
              почему ты устроен именно так, и перестать с этим спорить.»
            </p>
            <span className="quote-author mono">— ред. INNER COMPASS</span>
            <span className="quote-num">05.</span>
          </aside>
        </div>
      </section>

      <section className="why">
        <div className="section-head">
          <span className="mono">// 03 — WHY FOUR</span>
          <h2 className="section-title">
            <span className="title-stroke">ПОЧЕМУ</span>
            <span className="title-fill holo">ЧЕТЫРЕ</span>
          </h2>
        </div>
        <div className="why-grid">
          {[
            { n: '01', t: 'МЫ НЕ ОДНОМЕРНЫ', d: 'Одна модель — один ракурс. Четыре дают объём, как четыре стороны света.' },
            { n: '02', t: 'БЕРЕЖНО К СЕБЕ', d: 'Никаких диагнозов. Только язык, на котором проще говорить о своём внутреннем.' },
            { n: '03', t: 'ПРОЗРАЧНО', d: 'У каждой методики — её история, ограничения и научный статус. Без магии.' },
            { n: '04', t: 'ТИХО', d: 'Без кричащих баннеров и таймеров. Самопознание не любит спешки.' },
          ].map((it) => (
            <div className="why-item" key={it.n}>
              <div className="why-num mono">{it.n}.</div>
              <h4>{it.t}</h4>
              <p>{it.d}</p>
              <div className="why-corner" aria-hidden="true">+</div>
            </div>
          ))}
        </div>
      </section>

      <section className="start">
        <div className="section-head section-head-center">
          <span className="mono">// 05 — START</span>
          <h2 className="section-title">
            <span className="title-stroke">ГОТОВЫ ПОСМОТРЕТЬ</span>
            <span className="title-fill holo">В ЗЕРКАЛО?</span>
          </h2>
        </div>
        <p className="start-sub">
          Один тест-навигатор — и вы поймёте, какая из четырёх типологий
          сейчас расскажет о вас больше всего.
        </p>
        <SmartCTA onDone={() => navigate('/catalog')} />
      </section>
    </>
  )
}
