export default function CabecalhoPagina({ titulo, subtitulo }) {
  return (
    <div className="cabecalho-pagina">
      <h1>{titulo}</h1>
      {subtitulo && <p className="texto-suave">{subtitulo}</p>}
    </div>
  )
}
