import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { perfil } from '../data/perfil.js'
import { projetos } from '../data/projetos.js'
import { videos } from '../data/videos.js'
import { apresentacoes } from '../data/apresentacoes.js'
import { useTitulo } from '../hooks/useTitulo.js'
import { useScrollSpy } from '../hooks/useScrollSpy.js'
import { usePrefereMenosMovimento } from '../hooks/usePrefereMenosMovimento.js'
import { useSecaoAtiva } from '../contexts/SecaoAtivaContext.js'
import HangingIDBadge from '../components/cracha/HangingIDBadge.jsx'
import Hero from '../components/home/Hero.jsx'
import SecaoSobre from '../components/home/SecaoSobre.jsx'
import SecaoHabilidades from '../components/home/SecaoHabilidades.jsx'
import SecaoContato from '../components/home/SecaoContato.jsx'
import CabecalhoSecao from '../components/home/CabecalhoSecao.jsx'
import Revelar from '../components/home/Revelar.jsx'
import '../styles/home.css'

const secoes = [
  {
    para: '/projetos',
    icone: '⌘',
    titulo: 'Projetos',
    texto: 'Aplicações que desenvolvi, com link para testar e para o código.',
    total: projetos.length,
  },
  {
    para: '/videos',
    icone: '▶',
    titulo: 'Vídeos',
    texto: 'Demonstrações em vídeo dos meus projetos funcionando.',
    total: videos.length,
  },
  {
    para: '/apresentacoes',
    icone: '▤',
    titulo: 'Apresentações',
    texto: 'Slides em PPT de trabalhos e apresentações que fiz.',
    total: apresentacoes.length,
  },
]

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

      <section id="explorar" className="secao" aria-labelledby="secoes-titulo">
        <Revelar>
          <CabecalhoSecao id="secoes-titulo" rotulo="03 · Explorar" titulo="O que você encontra aqui" />
        </Revelar>
        <ul className="grade grade--3">
          {secoes.map((s, i) => (
            <Revelar as="li" key={s.para} atraso={i * 90}>
              <Link to={s.para} className="card card--link">
                <span className="card__icone" aria-hidden="true">
                  {s.icone}
                </span>
                <h3 className="card__titulo">{s.titulo}</h3>
                <p className="texto-suave">{s.texto}</p>
                <span className="card__rodape">
                  {s.total} {s.total === 1 ? 'item' : 'itens'} <span aria-hidden="true">→</span>
                </span>
              </Link>
            </Revelar>
          ))}
        </ul>
      </section>

      <SecaoContato contatos={perfil.contatos} />
    </>
  )
}
