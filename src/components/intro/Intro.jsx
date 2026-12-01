import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Pasta3D from './Pasta3D.jsx'
import Particulas from './Particulas.jsx'
import { usePrefereMenosMovimento } from '../../hooks/usePrefereMenosMovimento.js'
import { perfil } from '../../data/perfil.js'
import './intro.css'

// Momentos (ms) em que o portfólio começa a aparecer e em que a intro sai da tela.
// Devem acompanhar as durações definidas em intro.css.
const TEMPOS = {
  abrir: { revelar: 950, concluir: 1800 },
  rapido: { revelar: 0, concluir: 450 },
}

const ANO = new Date().getFullYear()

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
  const timers = useRef([])
  const quadro = useRef(0)
  const toque = useMemo(() => window.matchMedia('(hover: none)').matches, [])

  // Trava a rolagem enquanto a intro está na tela
  useEffect(() => {
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const lista = timers.current
    return () => {
      document.body.style.overflow = overflowAnterior
      lista.forEach(clearTimeout)
      cancelAnimationFrame(quadro.current)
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

  // A pasta inclina e o reflexo da capa acompanha o cursor (só mouse, sem redução de movimento).
  // Atualiza variáveis CSS direto no elemento, no máximo uma vez por quadro, sem re-renderizar.
  function aoMoverPonteiro(e) {
    if (menosMovimento || fase !== 'fechada' || e.pointerType !== 'mouse') return
    const { clientX, clientY } = e
    cancelAnimationFrame(quadro.current)
    quadro.current = requestAnimationFrame(() => {
      const el = inclinacaoRef.current
      if (!el) return
      const x = clientX / window.innerWidth - 0.5
      const y = clientY / window.innerHeight - 0.5
      el.style.setProperty('--ry', `${(x * 18).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${(-y * 14).toFixed(2)}deg`)
      el.style.setProperty('--mx', `${(50 + x * 90).toFixed(1)}%`)
      el.style.setProperty('--my', `${(40 + y * 90).toFixed(1)}%`)
    })
  }

  function aoSairPonteiro() {
    const el = inclinacaoRef.current
    if (!el) return
    ;['--ry', '--rx', '--mx', '--my'].forEach((v) => el.style.removeProperty(v))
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
      {/* Camadas de fundo */}
      <div className="intro__fundo" aria-hidden="true">
        <div className="intro__grade" />
        <Particulas />
        <div className="intro__luz" />
      </div>

      {/* Topo: identidade + pular */}
      <header className="intro__topo">
        <div className="intro__identidade">
          <span className="intro__marca" aria-hidden="true">&lt;/&gt;</span>
          <div>
            <p className="intro__nome">{perfil.nome}</p>
            <p className="intro__profissao">{perfil.profissao}</p>
          </div>
        </div>

        <button type="button" className="intro__pular" onClick={() => iniciar('pular')}>
          <span>Pular introdução</span>
          <kbd className="intro__pular-tecla" aria-hidden="true">Esc</kbd>
          <span className="intro__pular-seta" aria-hidden="true">→</span>
        </button>
      </header>

      {/* Centro: pasta + instrução */}
      <div className="intro__cena">
        <div className="intro__inclinacao" ref={inclinacaoRef}>
          <button
            type="button"
            className="intro__pasta-botao"
            onClick={() => iniciar('abrir')}
            aria-label="Abrir a pasta e explorar o portfólio"
          >
            <Pasta3D
              titulo="Portfólio"
              rotulos={['Front-End', 'React', 'UI Design']}
              assinatura={`</> ${perfil.apelido}`}
              ano={ANO}
            />
            <span className="intro__sombra" aria-hidden="true" />
          </button>
        </div>

        <div className="intro__texto">
          <p className="intro__titulo">Projetos, vídeos e apresentações</p>
          <p className="intro__dica">
            <span className="intro__indicador" aria-hidden="true" />
            {toque ? 'Toque' : 'Clique'} na pasta para explorar
            {!toque && (
              <span className="intro__tecla" aria-hidden="true">
                ou <kbd>Enter</kbd>
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Rodapé minimalista */}
      <footer className="intro__rodape" aria-hidden="true">
        <span>© {ANO} {perfil.nome}</span>
        <span>Todos os direitos reservados</span>
      </footer>
    </div>
  )
}
