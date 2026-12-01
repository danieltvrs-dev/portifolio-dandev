import { Link } from 'react-router-dom'
import { listarApresentacoes } from '../data/midias.js'
import CabecalhoPagina from '../components/CabecalhoPagina.jsx'
import LinkExterno from '../components/LinkExterno.jsx'
import { useTitulo } from '../hooks/useTitulo.js'

function formatarData(aaaaMm) {
  if (!aaaaMm) return ''
  const [ano, mes] = aaaaMm.split('-').map(Number)
  return new Date(ano, mes - 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
}

function extensao(caminho) {
  return caminho.split('.').pop().toUpperCase()
}

// Apresentações dos projetos (projetos.js) + avulsas (apresentacoes.js)
const apresentacoes = listarApresentacoes()

export default function Apresentacoes() {
  useTitulo('Apresentações')

  return (
    <>
      <CabecalhoPagina
        titulo="Apresentações"
        subtitulo="Slides de trabalhos e apresentações. Baixe o arquivo ou veja online."
      />

      {apresentacoes.length === 0 ? (
        <p className="vazio">Nenhuma apresentação cadastrada ainda.</p>
      ) : (
        <ul className="lista">
          {apresentacoes.map((a) => (
            <li key={a.id}>
              <article className="card card--linha">
                <span className="card__icone card__icone--grande" aria-hidden="true">
                  {a.arquivo ? extensao(a.arquivo) : 'PPT'}
                </span>
                <div className="card__corpo">
                  <h2 className="card__titulo">{a.titulo}</h2>
                  <p>{a.descricao}</p>
                  {a.data && (
                    <p className="texto-suave texto-pequeno">
                      <time dateTime={a.data}>{formatarData(a.data)}</time>
                    </p>
                  )}
                </div>
                <div className="acoes">
                  {a.projetoId && (
                    <Link to={`/projetos/${a.projetoId}`} className="botao">
                      Ver projeto <span aria-hidden="true">→</span>
                    </Link>
                  )}
                  {a.visualizar && (
                    <LinkExterno href={a.visualizar} className="botao botao--primario">
                      Ver online
                    </LinkExterno>
                  )}
                  {a.arquivo ? (
                    <a href={a.arquivo} download className="botao">
                      Baixar {extensao(a.arquivo)}
                      <span aria-hidden="true"> ↓</span>
                    </a>
                  ) : (
                    <span className="texto-suave texto-pequeno">Arquivo em breve</span>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
