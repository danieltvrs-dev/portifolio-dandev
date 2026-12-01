import { videos } from '../data/videos.js'
import CabecalhoPagina from '../components/CabecalhoPagina.jsx'
import LinkExterno from '../components/LinkExterno.jsx'
import { useTitulo } from '../hooks/useTitulo.js'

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
                <div className="video">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                    title={`Vídeo: ${v.titulo}`}
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="card__corpo">
                  <h2 className="card__titulo">{v.titulo}</h2>
                  <p>{v.descricao}</p>
                  <LinkExterno
                    href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                    className="link"
                  >
                    Abrir no YouTube
                  </LinkExterno>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
