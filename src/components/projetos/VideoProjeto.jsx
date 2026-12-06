import { useEffect, useRef, useState } from 'react'
import VideoYoutube from '../VideoYoutube.jsx'

function SemVideo({ titulo }) {
  return (
    <div className="projeto__sem-video">
      <span className="projeto__sem-video-icone" aria-hidden="true">
        ▶
      </span>
      <p>
        <strong>Vídeo em breve</strong>
      </p>
      <p>A demonstração em vídeo de {titulo} está sendo preparada.</p>
    </div>
  )
}

/**
 * Vídeo de demonstração do projeto: player centralizado e um botão que abre o
 * vídeo ampliado num pop-up (<dialog> nativo: Esc fecha e o foco fica preso nele).
 * O player do pop-up só existe enquanto ele está aberto, então fechar para o vídeo.
 */
export default function VideoProjeto({ youtubeId, titulo }) {
  const [aberto, setAberto] = useState(false)
  const dialogoRef = useRef(null)

  useEffect(() => {
    const dialogo = dialogoRef.current
    if (!dialogo) return
    if (aberto && !dialogo.open) dialogo.showModal()
    if (!aberto && dialogo.open) dialogo.close()
    document.documentElement.classList.toggle('sem-rolagem', aberto)
    return () => document.documentElement.classList.remove('sem-rolagem')
  }, [aberto])

  return (
    <section className="projeto__video" aria-labelledby="projeto-video-titulo">
      <h2 id="projeto-video-titulo" className="projeto__subtitulo">
        Vídeo de demonstração
      </h2>

      {youtubeId ? (
        <VideoYoutube youtubeId={youtubeId} titulo={titulo} className="projeto__player" />
      ) : (
        <SemVideo titulo={titulo} />
      )}

      <button type="button" className="botao projeto__ampliar" onClick={() => setAberto(true)}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Abrir em pop-up
      </button>

      <dialog
        ref={dialogoRef}
        className="video-popup"
        aria-label={`Vídeo de demonstração: ${titulo}`}
        onClose={() => setAberto(false)}
        // Clique no fundo escuro (fora do conteúdo) fecha
        onClick={(e) => e.target === e.currentTarget && setAberto(false)}
      >
        <div className="video-popup__conteudo">
          <div className="video-popup__topo">
            <p className="video-popup__titulo">{titulo}</p>
            <button type="button" className="botao-vidro video-popup__fechar" onClick={() => setAberto(false)}>
              <span aria-hidden="true">✕</span>
              <span className="sr-only">Fechar vídeo</span>
            </button>
          </div>
          {aberto &&
            (youtubeId ? (
              <VideoYoutube youtubeId={youtubeId} titulo={titulo} className="video-popup__player" />
            ) : (
              <SemVideo titulo={titulo} />
            ))}
        </div>
      </dialog>
    </section>
  )
}
