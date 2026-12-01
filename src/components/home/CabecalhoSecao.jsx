// Título padrão das seções da Home: rótulo pequeno + título + texto de apoio.
export default function CabecalhoSecao({ id, rotulo, titulo, children }) {
  return (
    <div className="secao__cabecalho">
      <p className="secao__rotulo">{rotulo}</p>
      <h2 id={id} className="secao__titulo">
        {titulo}
      </h2>
      {children && <p className="secao__apoio">{children}</p>}
    </div>
  )
}
