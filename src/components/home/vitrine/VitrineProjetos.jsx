import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { projetosEmDestaque } from '../../../data/projetos.js'
import { useNaTela } from '../../../hooks/useNaTela.js'
import CabecalhoSecao from '../CabecalhoSecao.jsx'
import CardVitrine from './CardVitrine.jsx'
import Icone from '../Icones.jsx'
import './vitrine.css'

// Vitrine da página inicial: 3 projetos em destaque + link para a página completa.
// Os dados vêm de projetos.js (campo "destaque"); a página Projetos continua com todos.
export default function VitrineProjetos() {
  const ref = useRef(null)
  const naTela = useNaTela(ref, { limite: 0.1 })
  const projetos = projetosEmDestaque(3)

  return (
    <section
      ref={ref}
      id="meus-projetos"
      className="secao vitrine"
      data-visivel={naTela}
      aria-labelledby="vitrine-titulo"
    >
      <div className="vitrine__cabecalho">
        <CabecalhoSecao id="vitrine-titulo" rotulo="03 · Projetos" titulo="Meus projetos">
          Aplicações que desenvolvi ao longo da minha formação em desenvolvimento de software.
        </CabecalhoSecao>
      </div>

      <ul className="vitrine__grade">
        {projetos.map((p, i) => (
          <CardVitrine key={p.id} projeto={p} indice={i} />
        ))}
      </ul>

      <p className="vitrine__todos">
        <Link to="/projetos" className="botao botao--seta">
          Ver todos os projetos
          <Icone nome="seta" tamanho={18} />
        </Link>
      </p>
    </section>
  )
}
