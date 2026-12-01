import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTema } from '../hooks/useTema.js'

const links = [
  { para: '/', rotulo: 'Início' },
  { para: '/projetos', rotulo: 'Projetos' },
  { para: '/videos', rotulo: 'Vídeos' },
  { para: '/apresentacoes', rotulo: 'Apresentações' },
]

export default function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false)
  const { tema, alternar } = useTema()
  const { pathname } = useLocation()

  useEffect(() => setMenuAberto(false), [pathname])

  return (
    <header className="cabecalho">
      <div className="container cabecalho__interno">
        <Link to="/" className="logo" aria-label="dandev, ir para o início">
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
              <li key={l.para}>
                <NavLink to={l.para} end={l.para === '/'} className="nav__link">
                  {l.rotulo}
                </NavLink>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="botao-icone"
            onClick={alternar}
            aria-label={tema === 'escuro' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            title={tema === 'escuro' ? 'Tema claro' : 'Tema escuro'}
          >
            <span aria-hidden="true">{tema === 'escuro' ? '☀' : '☾'}</span>
          </button>
        </nav>
      </div>
    </header>
  )
}
