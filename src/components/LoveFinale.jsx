import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

const lines = [
  'Você faz tudo ficar mais bonito.',
  'Meu lugar favorito é você.',
  'Eu não aguento contigo.',
]

export default function LoveFinale({ visible }) {
  const [line, setLine] = useState(0)
  const [ready, setReady] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)

  useEffect(() => {
    if (!visible) {
      setLine(0)
      setReady(false)
      setLetterOpen(false)
      return
    }
    const second = window.setTimeout(() => setLine(1), 3500)
    const third = window.setTimeout(() => setLine(2), 7000)
    const button = window.setTimeout(() => setReady(true), 10500)
    return () => {
      window.clearTimeout(second)
      window.clearTimeout(third)
      window.clearTimeout(button)
    }
  }, [visible])

  return createPortal(
    <div className={`love-finale${visible ? ' visible' : ''}`}>
      <div className="love-finale__inner">
        <p className="love-finale__line">{lines[line]}</p>
        <button
          type="button"
          className={`love-finale__button${ready ? ' ready' : ''}`}
          onClick={() => setLetterOpen(true)}
        >
          Abrir uma surpresa
        </button>
      </div>
      <div className={`love-finale__letter${letterOpen ? ' open' : ''}`} role="dialog" aria-modal="true">
        <h2>Uma surpresa para você</h2>
        <p>
          Você é uma pessoa muito especial e deixa tudo mais bonito por perto.
          Espero que esse pequeno gesto faça você sorrir hoje.
          Que a sua vida seja sempre cheia de bons momentos e felicidade.
        </p>
      </div>
    </div>,
    document.body,
  )
}
