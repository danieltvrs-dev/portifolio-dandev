import CabecalhoSecao from './CabecalhoSecao.jsx'
import Revelar from './Revelar.jsx'
import Icone from './Icones.jsx'

// Habilidades agrupadas por categoria. Sem níveis de domínio:
// só as tecnologias informadas em perfil.js. Categorias vazias não aparecem.
export default function SecaoHabilidades({ habilidades }) {
  const categorias = habilidades.filter((c) => c.itens.length > 0)

  return (
    <section id="habilidades" className="secao" aria-labelledby="habilidades-titulo">
      <Revelar>
        <CabecalhoSecao id="habilidades-titulo" rotulo="02 · Habilidades" titulo="Tecnologias que uso">
          Organizadas por área de atuação.
        </CabecalhoSecao>
      </Revelar>

      <ul className="habilidades">
        {categorias.map((c, i) => (
          <Revelar as="li" key={c.categoria} atraso={i * 90} className="habilidade">
            <div className="habilidade__topo">
              <span className="habilidade__icone">
                <Icone nome={c.categoria} />
              </span>
              <div>
                <h3 className="habilidade__titulo">{c.categoria}</h3>
                <p className="habilidade__total">
                  {c.itens.length} {c.itens.length === 1 ? 'tecnologia' : 'tecnologias'}
                </p>
              </div>
            </div>
            <ul className="habilidade__itens">
              {c.itens.map((item) => (
                <li key={item} className="tecnologia">
                  <span className="tecnologia__inicial" aria-hidden="true">
                    {item.slice(0, 2)}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Revelar>
        ))}
      </ul>
    </section>
  )
}
