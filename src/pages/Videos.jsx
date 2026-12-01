import { Link } from 'react-router-dom'
import { listarVideos } from '../data/midias.js'
import CabecalhoPagina from '../components/CabecalhoPagina.jsx'
import LinkExterno from '../components/LinkExterno.jsx'
import VideoYoutube from '../components/VideoYoutube.jsx'
import { useTitulo } from '../hooks/useTitulo.js'

// Vídeos dos projetos (cadastrados em projetos.js) + vídeos avulsos (videos.js)
const videos = listarVideos()

export default function Videos() {
  useTitulo('Vídeos')

  return (
    <>
      <CabecalhoPagina
        titulo="Vídeos"
        subtitulo="Demonstrações dos meus projetos em funcionamento."
      />

      {videos.length === 0 ? (
        <p className="vazio">Nenhum vídeo cadastrado ainda.</p>
      ) : (
        <ul className="grade grade--2">
          {videos.map((v) => (
            <li key={v.id}>
              <article className="card card--midia">
                <VideoYoutube youtubeId={v.youtubeId} titulo={v.titulo} />
                <div className="card__corpo">
                  <h2 className="card__titulo">{v.titulo}</h2>
                  <p>{v.descricao}</p>
                  <div className="acoes">
                    {v.projetoId && (
                      <Link to={`/projetos/${v.projetoId}`} className="link">
                        Ver projeto <span aria-hidden="true">→</span>
                      </Link>
                    )}
                    <LinkExterno
                      href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                      className="link"
                    >
                      Abrir no YouTube
                    </LinkExterno>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
