import { useState } from 'react'

const STATES = {
  idle: { label: 'Начать путь к себе', hint: 'Это займёт около 12 минут' },
  hover: { label: 'Готовы открыть карту?', hint: 'Никаких регистраций — обещаем' },
  loading: { label: 'Готовим ваше зеркало…', hint: 'Дышите ровно' },
  done: { label: 'Добро пожаловать домой', hint: 'Ваш профиль создан' },
}

export default function SmartCTA({ onDone }) {
  const [state, setState] = useState('idle')

  function start() {
    if (state === 'loading' || state === 'done') return
    setState('loading')
    setTimeout(() => {
      setState('done')
      if (onDone) setTimeout(onDone, 700)
    }, 1600)
  }

  const view = STATES[state]

  return (
    <div className="smart-cta-wrap">
      <button
        type="button"
        className={`smart-cta state-${state}`}
        onMouseEnter={() => state === 'idle' && setState('hover')}
        onMouseLeave={() => state === 'hover' && setState('idle')}
        onClick={start}
        disabled={state === 'loading'}
      >
        <span className="smart-cta-label">{view.label}</span>
        <span className="smart-cta-orb" aria-hidden="true">
          <span className="orb-pulse" />
        </span>
      </button>
      <div className="smart-cta-hint">{view.hint}</div>
    </div>
  )
}
