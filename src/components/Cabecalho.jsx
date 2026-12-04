import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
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
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
      </g>
    </svg>
  )
}

function IconeLua() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
      <path fill="currentColor" d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
    </svg>
  )
}

/**
 * Navbar flutuante em vidro fosco (glassmorphism).
 * - A cápsula fica dentro de um cabeçalho transparente de 64px (mesma altura de antes,
 *   da qual dependem a cena "Sobre mim" e as âncoras das seções).
 * - Um indicador em cápsula de vidro desliza até o item ativo.
 * - Ao rolar, o vidro fica um pouco mais opaco e ganha sombra (data-rolado).
 */
export default function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false)
  const [rolado, setRolado] = useState(false)
  const { tema, alternar } = useTema()
  const { pathname, key } = useLocation()
  const { ativa } = useSecaoAtiva()
  const progressoRef = useRef(null)
  const listaRef = useRef(null)
  const linksRef = useRef([])
  const escuro = tema === 'escuro'

  useEffect(() => setMenuAberto(false), [pathname, key])

  // Esc fecha o menu do celular
  useEffect(() => {
    if (!menuAberto) return
    const aoTeclar = (e) => e.key === 'Escape' && setMenuAberto(false)
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [menuAberto])

  // Rolagem: barra de progresso + estado "rolado" do vidro (1x por quadro)
  useEffect(() => {
    let quadro = 0
    function atualizar() {
      quadro = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
      progressoRef.current?.style.setProperty('--progresso', p.toFixed(4))
      setRolado(window.scrollY > 8)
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

  const secaoAtiva = useCallback(
    (id) => {
      if (pathname !== '/') return false
      return ativa === id || (!ativa && id === 'inicio')
    },
    [pathname, ativa]
  )

  const indiceAtivo = links.findIndex((l) =>
    l.secao ? secaoAtiva(l.secao) : pathname === l.para || pathname.startsWith(`${l.para}/`)
  )

  // Indicador deslizante: posição e largura do item ativo
  const posicionarIndicador = useCallback(() => {
    const lista = listaRef.current
    const alvo = linksRef.current[indiceAtivo]
    if (!lista) return
    if (!alvo) {
      lista.style.setProperty('--ind-opacidade', '0')
      return
    }
    lista.style.setProperty('--ind-x', `${alvo.offsetLeft}px`)
    lista.style.setProperty('--ind-y', `${alvo.offsetTop}px`)
    lista.style.setProperty('--ind-largura', `${alvo.offsetWidth}px`)
    lista.style.setProperty('--ind-altura', `${alvo.offsetHeight}px`)
    lista.style.setProperty('--ind-opacidade', '1')
  }, [indiceAtivo])

  useLayoutEffect(() => {
    posicionarIndicador()
  }, [posicionarIndicador, menuAberto])

  // Remede quando a lista muda de tamanho ou aparece (fontes, tela, menu do celular)
  useEffect(() => {
    const lista = listaRef.current
    if (!lista || typeof ResizeObserver === 'undefined') return
    const observador = new ResizeObserver(() => posicionarIndicador())
    observador.observe(lista)
    linksRef.current.forEach((el) => el && observador.observe(el))
    document.fonts?.ready.then(posicionarIndicador)
    return () => observador.disconnect()
  }, [posicionarIndicador])

  return (
    <header className="cabecalho" data-rolado={rolado} data-menu={menuAberto}>
      <div className="container cabecalho__area">
        <div className="vidro-nav">
          <Link to="/" state={{ secao: 'inicio' }} className="marca-nav" aria-label="dandev, ir para o início">
            <span className="marca-nav__simbolo" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path
                  d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="marca-nav__texto">
              dan<span className="marca-nav__destaque">dev</span>
            </span>
          </Link>

          <nav id="menu-principal" className="nav" aria-label="Principal">
            <ul ref={listaRef} className="nav__lista">
              <li className="nav__indicador" aria-hidden="true" />
              {links.map((l, i) => (
                <li key={l.secao ?? l.para}>
                  {l.secao ? (
                    <Link
                      ref={(el) => (linksRef.current[i] = el)}
                      to="/"
                      state={{ secao: l.secao }}
                      className={`nav__link${i === indiceAtivo ? ' active' : ''}`}
                      aria-current={i === indiceAtivo ? 'location' : undefined}
                    >
                      {l.rotulo}
                    </Link>
                  ) : (
                    <NavLink ref={(el) => (linksRef.current[i] = el)} to={l.para} className="nav__link">
                      {l.rotulo}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="vidro-nav__acoes">
            <button
              type="button"
              role="switch"
              aria-checked={escuro}
              className="botao-vidro tema-botao"
              onClick={alternar}
              aria-label="Tema escuro"
              title={escuro ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'}
            >
              <span className="tema-botao__icone tema-botao__icone--sol">
                <IconeSol />
              </span>
              <span className="tema-botao__icone tema-botao__icone--lua">
                <IconeLua />
              </span>
            </button>

            <button
              type="button"
              className="botao-vidro menu-botao"
              aria-expanded={menuAberto}
              aria-controls="menu-principal"
              onClick={() => setMenuAberto((v) => !v)}
            >
              <span className="menu-botao__linhas" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="sr-only">{menuAberto ? 'Fechar menu' : 'Abrir menu'}</span>
            </button>
          </div>

          <span ref={progressoRef} className="cabecalho__progresso" aria-hidden="true" />
        </div>
      </div>
    </header>
  )
}
