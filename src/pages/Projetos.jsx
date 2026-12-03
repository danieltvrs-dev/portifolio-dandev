import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { projetos } from '../data/projetos.js'
import CabecalhoPagina from '../components/CabecalhoPagina.jsx'
import LinkExterno from '../components/LinkExterno.jsx'
import TecnologiaTag from '../components/TecnologiaTag.jsx'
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
        subtitulo="Aplicações que desenvolvi durante a minha formação. Clique em um projeto para ver o vídeo e os detalhes."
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
            <article className="card card--projeto">
              <h2 className="card__titulo">
                {/* O link do título cobre o card inteiro */}
                <Link to={`/projetos/${p.id}`} className="card__link-principal">
                  {p.titulo}
                </Link>
              </h2>
              <p>{p.descricao}</p>
              <ul className="etiquetas" aria-label="Tecnologias">
                {p.tecnologias.map((t) => (
                  <TecnologiaTag key={t} nome={t} />
                ))}
              </ul>
              {p.video && (
                <p className="texto-suave texto-pequeno">
                  <span aria-hidden="true">▶</span> Com vídeo de demonstração
                </p>
              )}
              <span className="card__detalhes" aria-hidden="true">
                Ver detalhes <span>→</span>
              </span>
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
