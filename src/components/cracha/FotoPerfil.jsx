// Foto real do perfil. Sem foto cadastrada, mostra o monograma (nunca um rosto gerado).
// enquadramento: { zoom, foco } ajusta só o recorte da imagem.
export default function FotoPerfil({ foto, nome, monograma, enquadramento, className = '' }) {
  const estilo = enquadramento
    ? { '--foto-zoom': enquadramento.zoom ?? 1, '--foto-foco': enquadramento.foco ?? '50% 30%' }
    : undefined

  return (
    <div className={`foto-perfil ${className}`} style={estilo}>
      {foto ? (
        <img src={foto} alt={`Foto de ${nome}`} decoding="async" />
      ) : (
        <div className="foto-perfil__vazia" role="img" aria-label={`Monograma ${monograma} de ${nome}`}>
          <span>{monograma}</span>
        </div>
      )}
    </div>
  )
}
