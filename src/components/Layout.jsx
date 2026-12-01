import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Cabecalho from './Cabecalho.jsx'
import Rodape from './Rodape.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const primeiraVez = useRef(true)

  // Ao trocar de página: volta ao topo e leva o foco ao conteúdo
  // (ajuda quem navega por teclado ou leitor de tela).
  useEffect(() => {
    window.scrollTo(0, 0)
    if (primeiraVez.current) {
      primeiraVez.current = false
      return
    }
    mainRef.current?.focus()
  }, [pathname])

  return (
    <>
      <a className="pular-link" href="#conteudo" onClick={(e) => {
        e.preventDefault()
        mainRef.current?.focus()
      }}>
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo" ref={mainRef} tabIndex={-1} className="container principal">
        <Outlet />
      </main>
      <Rodape />
    </>
  )
}
