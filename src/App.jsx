import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Projetos from './pages/Projetos.jsx'
import Videos from './pages/Videos.jsx'
import Apresentacoes from './pages/Apresentacoes.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="projetos" element={<Projetos />} />
        <Route path="videos" element={<Videos />} />
        <Route path="apresentacoes" element={<Apresentacoes />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}
