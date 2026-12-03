import { useCallback, useEffect, useRef, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Intro from './components/intro/Intro.jsx'
import { IntroContext } from './contexts/IntroContext.js'
import Inicio from './pages/Inicio.jsx'
import Projetos from './pages/Projetos.jsx'
import ProjetoDetalhe from './pages/ProjetoDetalhe.jsx'
import Videos from './pages/Videos.jsx'
import Apresentacoes from './pages/Apresentacoes.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

export default function App() {
  // ativa: intro na tela, portfólio já montado por baixo (invisível)
  // revelando: portfólio aparece enquanto a intro some
  // concluida: intro removida
  // ?intro=0 na URL abre o site direto, sem a tela de entrada
  // (ex.: http://localhost:5173/?intro=0#/projetos)
  const [intro, setIntro] = useState(() =>
    new URLSearchParams(window.location.search).get('intro') === '0' ? 'concluida' : 'ativa'
  )
  const appRef = useRef(null)

  // Enquanto a intro está ativa, o portfólio não recebe foco nem cliques
  useEffect(() => {
    if (appRef.current) appRef.current.inert = intro !== 'concluida'
  }, [intro])

  const revelar = useCallback(() => setIntro('revelando'), [])
  const concluir = useCallback(() => {
    setIntro('concluida')
    requestAnimationFrame(() => document.getElementById('conteudo')?.focus({ preventScroll: true }))
  }, [])

  const classeApp = {
    ativa: 'app app--oculto',
    revelando: 'app app--revelando',
    concluida: 'app',
  }[intro]

  return (
    <>
      {intro !== 'concluida' && <Intro onRevelar={revelar} onConcluir={concluir} />}

      <div ref={appRef} className={classeApp}>
        <IntroContext.Provider value={intro}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Inicio />} />
            <Route path="projetos" element={<Projetos />} />
            <Route path="projetos/:id" element={<ProjetoDetalhe />} />
            <Route path="videos" element={<Videos />} />
            <Route path="apresentacoes" element={<Apresentacoes />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Routes>
        </IntroContext.Provider>
      </div>
    </>
  )
}
