import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { TYPOLOGIES, QUIZZES, computeResult } from '../data/typologies'
import { useAuth } from '../context/AuthContext'

export default function TestPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, saveResult } = useAuth()
  const data = TYPOLOGIES.find((t) => t.id === id)
  const quiz = QUIZZES[id]
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])

  if (!data || !quiz) {
    return (
      <section className="catalog">
        <div className="empty">
          <p className="mono">// 404</p>
          <h3>Тест не найден</h3>
          <Link to="/catalog" className="ui-btn ui-btn-primary ui-btn-md">В каталог</Link>
        </div>
      </section>
    )
  }

  const total = quiz.questions.length
  const item = quiz.questions[step]
  const percent = (step / total) * 100

  function choose(opt, idx) {
    const next = [...answers]
    next[step] = { index: idx, val: opt.val }
    setAnswers(next)
  }

  function goNext() {
    if (!answers[step]) return
    if (step < total - 1) {
      setStep(step + 1)
    } else {
      const result = computeResult(id, answers)
      if (user) saveResult(id, result)
      // pass result via navigation state
      navigate(`/result/${id}`, { state: { result, answers } })
    }
  }

  return (
    <section className="test-page" style={{ '--g0': data.grad[0], '--g1': data.grad[1] }}>
      <div className="test-head">
        <Link to={`/typology/${id}`} className="mono back-link">← {data.title}</Link>
        <div className="mono">// тест · {step + 1} / {total}</div>
      </div>

      <div className="progress">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>

      <div className="test-card" key={step}>
        <div className="mono q-counter">Вопрос {step + 1} из {total}</div>
        <h2 className="q-text">{item.q}</h2>
        {item.trait && <div className="mono q-trait">{item.trait}</div>}

        <div className="options">
          {item.options.map((o, i) => (
            <button
              key={i}
              type="button"
              className={`option ${answers[step]?.index === i ? 'is-chosen' : ''}`}
              onClick={() => choose(o, i)}
            >
              <span className="option-dot" aria-hidden="true" />
              <span>{o.label}</span>
            </button>
          ))}
        </div>

        <div className="test-nav">
          <button
            className="ui-btn ui-btn-ghost ui-btn-md"
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
          >
            ← Назад
          </button>
          <button
            className="ui-btn ui-btn-primary ui-btn-md"
            onClick={goNext}
            disabled={!answers[step]}
          >
            {step === total - 1 ? 'Узнать результат' : 'Далее →'}
          </button>
        </div>
      </div>

      {!user && (
        <div className="test-note mono">
          // войдите, чтобы сохранить результат — <Link to="/login">вход</Link>
        </div>
      )}
    </section>
  )
}
