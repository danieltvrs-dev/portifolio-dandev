import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Pasta3D from './Pasta3D.jsx'
import { usePrefereMenosMovimento } from '../../hooks/usePrefereMenosMovimento.js'
import { perfil } from '../../data/perfil.js'
import './intro.css'

// Momentos (ms) em que o portfólio começa a aparecer e em que a intro sai da tela.
// Devem acompanhar as durações definidas em intro.css.
const TEMPOS = {
  abrir: { revelar: 950, concluir: 1800 },
  rapido: { revelar: 0, concluir: 450 },
}

/**
 * Tela de entrada com a pasta 3D.
 * - onRevelar: o portfólio (já montado por baixo) começa a aparecer
 * - onConcluir: a intro terminou e pode ser removida
 */
export default function Intro({ onRevelar, onConcluir }) {
  // fechada -> abrindo (animação completa) | pulando (fade simples)
  const [fase, setFase] = useState('fechada')
  const menosMovimento = usePrefereMenosMovimento()
  const inclinacaoRef = useRef(null)
  const botaoRef = useRef(null)
  const timers = useRef([])
  const toque = useMemo(() => window.matchMedia('(hover: none)').matches, [])

  // Trava a rolagem enquanto a intro está na tela
  useEffect(() => {
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const lista = timers.current
    return () => {
      document.body.style.overflow = overflowAnterior
      lista.forEach(clearTimeout)
    }
  }, [])

  const iniciar = useCallback(
    (modo) => {
      if (fase !== 'fechada') return
      const rapido = modo === 'pular' || menosMovimento
      setFase(rapido ? 'pulando' : 'abrindo')
      const t = rapido ? TEMPOS.rapido : TEMPOS.abrir
      timers.current.push(setTimeout(onRevelar, t.revelar), setTimeout(onConcluir, t.concluir))
    },
    [fase, menosMovimento, onRevelar, onConcluir]
  )

  // Teclado: Esc pula a introdução; Enter/Espaço abrem a pasta mesmo sem foco nela
  // (com foco num botão, o próprio botão trata o Enter/Espaço).
  useEffect(() => {
    const aoTeclar = (e) => {
      if (e.key === 'Escape') {
        iniciar('pular')
      } else if ((e.key === 'Enter' || e.key === ' ') && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault()
        iniciar('abrir')
      }
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [iniciar])

  // Inclinação suave da pasta acompanhando o mouse (só desktop, sem redução de movimento).
  // Atualiza variáveis CSS direto no elemento, sem re-renderizar o React.
  function aoMoverPonteiro(e) {
    if (menosMovimento || fase !== 'fechada' || e.pointerType !== 'mouse') return
    const x = e.clientX / window.innerWidth - 0.5
    const y = e.clientY / window.innerHeight - 0.5
    inclinacaoRef.current?.style.setProperty('--ry', `${(x * 18).toFixed(2)}deg`)
    inclinacaoRef.current?.style.setProperty('--rx', `${(-y * 14).toFixed(2)}deg`)
  }

  function aoSairPonteiro() {
    inclinacaoRef.current?.style.setProperty('--ry', '0deg')
    inclinacaoRef.current?.style.setProperty('--rx', '0deg')
  }

  return (
    <div
      className="intro"
      data-fase={fase}
      role="dialog"
      aria-modal="true"
      aria-label="Introdução do portfólio"
      onPointerMove={aoMoverPonteiro}
      onPointerLeave={aoSairPonteiro}
    >
      <div className="intro__grade" aria-hidden="true" />
      <div className="intro__luz" aria-hidden="true" />

      <button type="button" className="intro__pular" onClick={() => iniciar('pular')}>
        Pular introdução
      </button>

      <div className="intro__cena">
        <div className="intro__inclinacao" ref={inclinacaoRef}>
          <button
            ref={botaoRef}
            type="button"
            className="intro__pasta-botao"
            onClick={() => iniciar('abrir')}
            aria-label="Abrir a pasta e explorar o portfólio"
          >
            <Pasta3D
              titulo="Portfólio"
              rotulos={['Front-End', 'React', 'UI Design']}
              assinatura={`</> ${perfil.apelido}`}
              ano={new Date().getFullYear()}
            />
            <span className="intro__sombra" aria-hidden="true" />
          </button>
        </div>

        <div className="intro__texto">
          <p className="intro__titulo">Meu Portfólio</p>
          <p className="intro__dica">
            {toque ? 'Toque' : 'Clique'} para explorar
            {!toque && (
              <span className="intro__tecla" aria-hidden="true">
                ou <kbd>Enter</kbd>
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
