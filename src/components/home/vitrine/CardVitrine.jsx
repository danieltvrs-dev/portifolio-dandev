import { Link } from 'react-router-dom'
import TecnologiaTag from '../../TecnologiaTag.jsx'
import LinkExterno from '../../LinkExterno.jsx'
import Icone from '../Icones.jsx'

const MAX_TECNOLOGIAS = 4

/**
 * Card de projeto da vitrine: imagem em destaque, nome, descrição curta,
 * tecnologias e links. Sem imagem real, mostra uma capa neutra (não simula telas).
 * indice: posição, para a entrada escalonada.
 */
export default function CardVitrine({ projeto, indice }) {
  const tecs = projeto.tecnologias.slice(0, MAX_TECNOLOGIAS)
  const resto = projeto.tecnologias.length - tecs.length

  return (
    <li className="vitrine__item" style={{ '--i': indice }}>
      <article className="vitrine-card">
        <Link to={`/projetos/${projeto.id}`} className="vitrine-card__imagem" tabIndex={-1} aria-hidden="true">
          {projeto.imagem ? (
            <img
              src={projeto.imagem}
              alt=""
              loading="lazy"
              decoding="async"
              width="1200"
              height="750"
            />
          ) : (
            <span className="vitrine-card__capa">
              <span className="vitrine-card__capa-nome">{projeto.titulo}</span>
              <span className="vitrine-card__capa-aviso">Imagem em breve</span>
            </span>
          )}
        </Link>

        <div className="vitrine-card__corpo">
          <p className="vitrine-card__numero" aria-hidden="true">
            {String(indice + 1).padStart(2, '0')}
            <span className="vitrine-card__traco" />
          </p>
          <h3 className="vitrine-card__titulo">
            <Link to={`/projetos/${projeto.id}`}>{projeto.titulo}</Link>
          </h3>
          <p className="vitrine-card__descricao">{projeto.descricao}</p>

          <ul className="vitrine-card__tecs" aria-label="Tecnologias">
            {tecs.map((t) => (
              <TecnologiaTag key={t} nome={t} />
            ))}
            {resto > 0 && <li className="tec tec--mais">+{resto}</li>}
          </ul>

          <div className="vitrine-card__links">
            <Link to={`/projetos/${projeto.id}`} className="botao botao--primario botao--seta">
              Ver projeto
              <Icone nome="seta" tamanho={16} />
            </Link>
            {projeto.codigo && (
              <LinkExterno href={projeto.codigo} className="botao botao--github">
                <Icone nome="GitHub" tamanho={16} />
                GitHub
              </LinkExterno>
            )}
          </div>
        </div>
      </article>
    </li>
  )
}
