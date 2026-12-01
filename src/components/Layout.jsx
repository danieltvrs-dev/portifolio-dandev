import { useEffect, useMemo, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Cabecalho from './Cabecalho.jsx'
import Rodape from './Rodape.jsx'
import { SecaoAtivaContext } from '../contexts/SecaoAtivaContext.js'

export default function Layout() {
  const { pathname, state } = useLocation()
  const mainRef = useRef(null)
  const primeiraVez = useRef(true)
  const [ativa, setAtiva] = useState(null)
  const secao = useMemo(() => ({ ativa, setAtiva }), [ativa])

  // Ao trocar de página: volta ao topo e leva o foco ao conteúdo
  // (ajuda quem navega por teclado ou leitor de tela).
  // Se o link pediu uma seção da Home, a própria Home cuida da rolagem.
  useEffect(() => {
    if (primeiraVez.current) {
      primeiraVez.current = false
      return
    }
    if (state?.secao) return
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return (
    <SecaoAtivaContext.Provider value={secao}>
      <a
        className="pular-link"
        href="#conteudo"
        onClick={(e) => {
          e.preventDefault()
          mainRef.current?.focus()
        }}
      >
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo" ref={mainRef} tabIndex={-1} className="container principal">
        <Outlet />
      </main>
      <Rodape />
    </SecaoAtivaContext.Provider>
  )
}
