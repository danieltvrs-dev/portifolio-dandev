import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { perfil } from '../data/perfil.js'
import { useTitulo } from '../hooks/useTitulo.js'
import { useScrollSpy } from '../hooks/useScrollSpy.js'
import { usePrefereMenosMovimento } from '../hooks/usePrefereMenosMovimento.js'
import { useSecaoAtiva } from '../contexts/SecaoAtivaContext.js'
import HangingIDBadge from '../components/cracha/HangingIDBadge.jsx'
import Hero from '../components/home/Hero.jsx'
import SecaoSobre from '../components/home/SecaoSobre.jsx'
import SecaoHabilidades from '../components/home/SecaoHabilidades.jsx'
import SecaoContato from '../components/home/SecaoContato.jsx'
import VitrineProjetos from '../components/home/vitrine/VitrineProjetos.jsx'
import '../styles/home.css'

// Seções acompanhadas pelo menu (scroll-spy)
const IDS_SECOES = ['inicio', 'sobre', 'habilidades', 'contato']

export default function Inicio() {
  useTitulo('')
  const { state, key } = useLocation()
  const { setAtiva } = useSecaoAtiva()
  const reduzir = usePrefereMenosMovimento()

  useScrollSpy(IDS_SECOES, setAtiva)

  // Links do menu ("Sobre mim", "Contato"...) chegam com state.secao: rola até ela
  useEffect(() => {
    const id = state?.secao
    if (!id) return
    const quadro = requestAnimationFrame(() => {
      const comportamento = reduzir ? 'auto' : 'smooth'
      if (id === 'inicio') {
        window.scrollTo({ top: 0, behavior: comportamento })
      } else {
        // "sobre" leva à página já aberta na tela do notebook; "sobre-cena" ao começo da cena
        const alvo = { sobre: 'sobre-destino', 'sobre-cena': 'sobre' }[id] ?? id
        document.getElementById(alvo)?.scrollIntoView({ behavior: comportamento, block: 'start' })
      }
    })
    return () => cancelAnimationFrame(quadro)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return (
    <>
      <HangingIDBadge pessoa={perfil} />

      <Hero perfil={perfil} />

      <SecaoSobre perfil={perfil} />

      <SecaoHabilidades habilidades={perfil.habilidades} />

      <VitrineProjetos />

      <SecaoContato contatos={perfil.contatos} />
    </>
  )
}
