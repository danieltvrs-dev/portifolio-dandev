import { useMemo, useState } from 'react'
import { projetos } from '../data/projetos.js'
import CabecalhoPagina from '../components/CabecalhoPagina.jsx'
import LinkExterno from '../components/LinkExterno.jsx'
import { useTitulo } from '../hooks/useTitulo.js'

const TODAS = 'Todas'

export default function Projetos() {
  useTitulo('Projetos')
  const [filtro, setFiltro] = useState(TODAS)

  const tecnologias = useMemo(
    () => [TODAS, ...new Set(projetos.flatMap((p) => p.tecnologias))],
    []
  )
  const visiveis =
    filtro === TODAS ? projetos : projetos.filter((p) => p.tecnologias.includes(filtro))

  return (
    <>
      <CabecalhoPagina
        titulo="Projetos"
        subtitulo="Aplicações que desenvolvi. Use o filtro para ver por tecnologia."
      />

      <div className="filtros" role="group" aria-label="Filtrar projetos por tecnologia">
        {tecnologias.map((t) => (
          <button
            key={t}
            type="button"
            className="filtro"
            aria-pressed={filtro === t}
            onClick={() => setFiltro(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <p className="texto-suave contagem" aria-live="polite">
        {visiveis.length} {visiveis.length === 1 ? 'projeto encontrado' : 'projetos encontrados'}
      </p>

      <ul className="grade grade--2">
        {visiveis.map((p) => (
          <li key={p.id}>
            <article className="card">
              <h2 className="card__titulo">{p.titulo}</h2>
              <p>{p.descricao}</p>
              <ul className="etiquetas" aria-label="Tecnologias">
                {p.tecnologias.map((t) => (
                  <li key={t} className="etiqueta etiqueta--pequena">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="acoes card__acoes">
                {p.demo && (
                  <LinkExterno href={p.demo} className="botao botao--primario">
                    Ver aplicação
                  </LinkExterno>
                )}
                {p.codigo && <LinkExterno href={p.codigo}>Código</LinkExterno>}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  )
}
