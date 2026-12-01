// Foto real do perfil. Sem foto cadastrada, mostra o monograma (nunca um rosto gerado).
export default function FotoPerfil({ foto, nome, monograma, className = '' }) {
  return (
    <div className={`foto-perfil ${className}`}>
      {foto ? (
        <img src={foto} alt={`Foto de ${nome}`} loading="lazy" decoding="async" />
      ) : (
        <div className="foto-perfil__vazia" role="img" aria-label={`Monograma ${monograma} de ${nome}`}>
          <span>{monograma}</span>
        </div>
      )}
    </div>
  )
}
