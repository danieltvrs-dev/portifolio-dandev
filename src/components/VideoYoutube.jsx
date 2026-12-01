// Vídeo do YouTube responsivo (16:9), sem cookies de rastreamento até dar play.
export default function VideoYoutube({ youtubeId, titulo, className = '' }) {
  return (
    <div className={`video ${className}`}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
        title={`Vídeo: ${titulo}`}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
