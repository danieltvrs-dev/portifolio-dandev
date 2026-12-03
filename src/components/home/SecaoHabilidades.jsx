import CabecalhoSecao from './CabecalhoSecao.jsx'
import Revelar from './Revelar.jsx'
import GrupoStack from './habilidades/GrupoStack.jsx'
import './habilidades/habilidades.css'

// Habilidades como um painel de patrocinadores: logos oficiais por stack.
// Sem níveis de domínio; só as tecnologias de perfil.js. Stack vazia não aparece.
export default function SecaoHabilidades({ habilidades }) {
  const stacks = habilidades.filter((c) => c.itens.length > 0)

  return (
    <section id="habilidades" className="secao" aria-labelledby="habilidades-titulo">
      <Revelar>
        <CabecalhoSecao id="habilidades-titulo" rotulo="02 · Habilidades" titulo="Competências técnicas">
          Tecnologias que venho estudando e aplicando no desenvolvimento de software, organizadas por
          área de conhecimento.
        </CabecalhoSecao>
      </Revelar>

      <div className="painel">
        {stacks.map((s, i) => (
          <GrupoStack key={s.categoria} categoria={s.categoria} itens={s.itens} ordem={i} />
        ))}
      </div>
    </section>
  )
}
