import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTema } from '../hooks/useTema.js'
import { useSecaoAtiva } from '../contexts/SecaoAtivaContext.js'

// secao: rola até a seção da Home; para: abre outra página
const links = [
  { secao: 'inicio', rotulo: 'Início' },
  { secao: 'sobre', rotulo: 'Sobre mim' },
  { secao: 'habilidades', rotulo: 'Habilidades' },
  { para: '/projetos', rotulo: 'Projetos' },
  { para: '/videos', rotulo: 'Vídeos' },
  { para: '/apresentacoes', rotulo: 'Apresentações' },
  { secao: 'contato', rotulo: 'Contato' },
]

function IconeSol() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
      </g>
    </svg>
  )
}

function IconeLua() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path fill="currentColor" d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
    </svg>
  )
}

export default function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false)
  const { tema, alternar } = useTema()
  const { pathname, key } = useLocation()
  const { ativa } = useSecaoAtiva()
  const progressoRef = useRef(null)
  const escuro = tema === 'escuro'

  useEffect(() => setMenuAberto(false), [pathname, key])

  // Indicador de rolagem: barra fina no pé do cabeçalho (atualiza 1x por quadro)
  useEffect(() => {
    let quadro = 0
    function atualizar() {
      quadro = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
      progressoRef.current?.style.setProperty('--progresso', p.toFixed(4))
    }
    function aoRolar() {
      if (!quadro) quadro = requestAnimationFrame(atualizar)
    }
    atualizar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    window.addEventListener('resize', aoRolar)
    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('scroll', aoRolar)
      window.removeEventListener('resize', aoRolar)
    }
  }, [pathname])

  function secaoAtiva(id) {
    if (pathname !== '/') return false
    return ativa === id || (!ativa && id === 'inicio')
  }

  return (
    <header className="cabecalho">
      <div className="container cabecalho__interno">
        <Link to="/" state={{ secao: 'inicio' }} className="logo" aria-label="dandev, ir para o início">
          <span className="logo__marca" aria-hidden="true">&lt;/&gt;</span>
          dandev
        </Link>

        <button
          type="button"
          className="botao-icone menu-botao"
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          onClick={() => setMenuAberto((v) => !v)}
        >
          <span aria-hidden="true">{menuAberto ? '✕' : '☰'}</span>
          <span className="sr-only">{menuAberto ? 'Fechar menu' : 'Abrir menu'}</span>
        </button>

        <nav
          id="menu-principal"
          className={`nav ${menuAberto ? 'nav--aberta' : ''}`}
          aria-label="Principal"
        >
          <ul className="nav__lista">
            {links.map((l) => (
              <li key={l.secao ?? l.para}>
                {l.secao ? (
                  <Link
                    to="/"
                    state={{ secao: l.secao }}
                    className={`nav__link${secaoAtiva(l.secao) ? ' active' : ''}`}
                    aria-current={secaoAtiva(l.secao) ? 'location' : undefined}
                  >
                    {l.rotulo}
                  </Link>
                ) : (
                  <NavLink to={l.para} className="nav__link">
                    {l.rotulo}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>

          <button
            type="button"
            role="switch"
            aria-checked={escuro}
            className="tema-switch"
            onClick={alternar}
            aria-label="Tema escuro"
          >
            <span className="tema-switch__trilho" aria-hidden="true">
              <span className="tema-switch__icone tema-switch__icone--sol">
                <IconeSol />
              </span>
              <span className="tema-switch__icone tema-switch__icone--lua">
                <IconeLua />
              </span>
              <span className="tema-switch__botao" />
            </span>
          </button>
        </nav>
      </div>
      <span ref={progressoRef} className="cabecalho__progresso" aria-hidden="true" />
    </header>
  )
}
