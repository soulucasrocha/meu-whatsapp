import { useEffect, useState } from 'react'
import './WhatsAppLoading.css'

const messages = [
  { at: 0,    text: 'Inicializando...' },
  { at: 800,  text: 'Conectando ao servidor...' },
  { at: 1800, text: 'Verificando credenciais...' },
  { at: 2600, text: 'Carregando conversas...' },
  { at: 3200, text: 'Quase lá...' },
]

export default function WhatsAppLoading() {
  const [statusText, setStatusText] = useState('Inicializando...')

  useEffect(() => {
    const timers = messages.map(({ at, text }) =>
      setTimeout(() => setStatusText(text), at)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="app">
      <main className="main">
        <div className="loading-card">
          <div className="logo-wrap">
            <div className="logo-ring-2" />
            <div className="logo-ring" />
            <div className="logo-circle">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M24 4C13 4 4 13 4 24C4 27.6 5 31 6.8 33.8L4.2 43.8L14.4 41.2C17.1 42.8 20.4 43.8 24 43.8C35 43.8 44 34.8 44 23.8C44 13 35 4 24 4ZM17.4 14.6C17.8 14.6 18.2 14.6 18.6 14.8C19 15 19.2 15.2 19.4 15.8L21.2 20.4C21.4 20.8 21.4 21.2 21.2 21.6C21 22 20.8 22.2 20.4 22.6C20 23 19.8 23.2 20 23.6C20.4 24.2 21.4 25.6 22.6 26.8C24 28 25.2 28.8 25.8 29.2C26.2 29.4 26.6 29.4 26.8 29C27 28.6 27.8 27.6 28.2 27.2C28.6 26.8 28.8 26.8 29.2 27L33.6 29.2C34 29.4 34.2 29.8 34.2 30.2C34.2 31.2 33.6 32.2 32.8 32.8C32 33.4 30.8 33.8 30.2 33.8C28.8 33.8 26.6 33.2 23 30.8C20.4 29 18 26.4 16.6 23.4C15.8 21.8 15.6 20 16 18.4C16.2 16.8 17 15.4 17.4 14.6Z"
                  fill="white"
                />
              </svg>
            </div>
          </div>

          <div className="brand-text">
            <span className="brand-name">WhatsApp</span>
            <span className="brand-sub">{statusText}</span>
          </div>

          <div className="progress-wrap">
            <div className="progress-track">
              <div className="progress-bar" />
            </div>
          </div>
        </div>

        <div className="meta-footer">
          <span className="meta-from">de</span>
          <span className="meta-brand">
            <span className="meta-icon" />
            Meta
          </span>
        </div>
      </main>
    </div>
  )
}
