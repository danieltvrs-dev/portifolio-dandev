import { useRef } from 'react'
import LogoMarca from './LogoMarca.jsx'
import { useNaTela } from '../../../hooks/useNaTela.js'

/**
 * Um bloco do painel (uma stack): rótulo + logos.
 * Ocupa espaço proporcional à quantidade de marcas (--itens).
 */
export default function GrupoStack({ categoria, itens, ordem }) {
  const ref = useRef(null)
  const naTela = useNaTela(ref)
  const idTitulo = `stack-${categoria.toLowerCase().replace(/[^a-z]+/g, '-')}`

  return (
    <section
      ref={ref}
      className="stack"
      data-visivel={naTela}
      aria-labelledby={idTitulo}
      style={{ '--itens': itens.length, '--g': ordem }}
    >
      <header className="stack__topo">
        <h3 id={idTitulo} className="stack__titulo">
          <span className="stack__numero" aria-hidden="true">
            {String(ordem + 1).padStart(2, '0')}
          </span>
          {categoria}
        </h3>
        <span className="stack__total">
          {itens.length} {itens.length === 1 ? 'tecnologia' : 'tecnologias'}
        </span>
      </header>

      <ul className="stack__marcas">
        {itens.map((nome, i) => (
          <LogoMarca key={nome} nome={nome} indice={i} />
        ))}
      </ul>
    </section>
  )
}
