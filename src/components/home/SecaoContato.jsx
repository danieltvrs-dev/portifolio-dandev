import { useRef, useState } from 'react'
import { canaisDeContato } from '../../data/contatos.js'
import { perfil } from '../../data/perfil.js'
import { useNaTela } from '../../hooks/useNaTela.js'
import Icone from './Icones.jsx'
import FormularioContato from './contato/FormularioContato.jsx'
import './contato/contato.css'

// Seção final: convite ao contato, canais reais (de perfil.js) e formulário.
export default function SecaoContato() {
  const ref = useRef(null)
  const naTela = useNaTela(ref, { limite: 0.08 })
  const canais = canaisDeContato()
  const [copiado, setCopiado] = useState(false)

  async function copiarEmail() {
    try {
      await navigator.clipboard.writeText(perfil.email)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      /* sem permissão de área de transferência: o link continua funcionando */
    }
  }

  return (
    <section
      ref={ref}
      id="contato"
      className="secao secao--faixa contato"
      data-visivel={naTela}
      aria-labelledby="contato-titulo"
    >
      <div className="contato__grade">
        <div className="contato__texto">
          <p className="secao__rotulo contato__anim" style={{ '--ordem': 0 }}>
            04 · Contato
          </p>
          <h2 id="contato-titulo" className="secao__titulo contato__anim" style={{ '--ordem': 1 }}>
            Vamos conversar?
          </h2>
          <p className="contato__destaque contato__anim" style={{ '--ordem': 2 }}>
            Estou aberto a novas oportunidades.
          </p>
          <p className="contato__apoio contato__anim" style={{ '--ordem': 3 }}>
            Busco oportunidades de estágio e de projetos em desenvolvimento de software. Também gosto
            de conversar sobre engenharia de software, dados e inteligência artificial.
          </p>

          <ul className="canais">
            {canais.map((c, i) => (
              <li
                key={c.tipo}
                className={`canal contato__anim${c.tipo === 'E-mail' ? ' canal--copiavel' : ''}`}
                style={{ '--ordem': 4 + i }}
              >
                <a
                  className="canal__link"
                  href={c.url}
                  {...(c.externo ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <span className="canal__icone">
                    <Icone nome={c.tipo} />
                  </span>
                  <span className="canal__textos">
                    <span className="canal__tipo">{c.tipo}</span>
                    <span className="canal__valor">{c.valor}</span>
                  </span>
                  <span className="canal__seta" aria-hidden="true">
                    <Icone nome="seta" tamanho={18} />
                  </span>
                  {c.externo && <span className="sr-only"> (abre em nova aba)</span>}
                </a>
                {c.tipo === 'E-mail' && (
                  <button type="button" className="canal__copiar" onClick={copiarEmail}>
                    {copiado ? 'Copiado!' : 'Copiar'}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="contato__formulario contato__anim" style={{ '--ordem': 3 }}>
          <FormularioContato destino={perfil.email} />
        </div>
      </div>
    </section>
  )
}
