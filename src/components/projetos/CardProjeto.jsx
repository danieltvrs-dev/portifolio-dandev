import { Link } from 'react-router-dom'
import TecnologiaTag from '../TecnologiaTag.jsx'

const MAX_TECS = 4

/**
 * Card de produto da página Projetos: captura real, nome, descrição breve e
 * tecnologias. O card inteiro é um link para os detalhes (vídeo e informações
 * completas ficam só lá). destaque: projeto marcado com destaque em projetos.js.
 */
export default function CardProjeto({ projeto, indice = 0, destaque = false }) {
  const extras = projeto.tecnologias.length - MAX_TECS

  return (
    <li className="pcard-item" style={{ '--i': indice }}>
      <Link
        to={`/projetos/${projeto.id}`}
        className={`pcard${destaque ? ' pcard--destaque' : ''}`}
        aria-label={`${projeto.titulo}: ver detalhes do projeto`}
      >
        <div className="pcard__midia">
          {projeto.imagem ? (
            <img src={projeto.imagem} alt="" loading="lazy" className="pcard__imagem" />
          ) : (
            <span className="pcard__sem-imagem" aria-hidden="true">
              {projeto.titulo}
            </span>
          )}
          {destaque && <span className="pcard__selo">Destaque</span>}
          {projeto.video && (
            <span className="pcard__video" title="Tem vídeo de demonstração">
              <span aria-hidden="true">▶</span> Vídeo
            </span>
          )}
        </div>

        <div className="pcard__corpo">
          <h2 className="pcard__titulo">{projeto.titulo}</h2>
          <p className="pcard__descricao">{projeto.descricao}</p>

          <ul className="pcard__tecs" aria-label="Tecnologias">
            {projeto.tecnologias.slice(0, MAX_TECS).map((t) => (
              <TecnologiaTag key={t} nome={t} />
            ))}
            {extras > 0 && (
              <li className="tec pcard__mais" title={projeto.tecnologias.slice(MAX_TECS).join(', ')}>
                +{extras}
              </li>
            )}
          </ul>

          <span className="pcard__acao" aria-hidden="true">
            Ver detalhes
            <span className="pcard__seta">→</span>
          </span>
        </div>
      </Link>
    </li>
  )
}
