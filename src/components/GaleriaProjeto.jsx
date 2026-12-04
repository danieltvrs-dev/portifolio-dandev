import { useState } from 'react'

/**
 * Galeria de fotos de um projeto: foto ampliada + legenda, setas e miniaturas.
 * fotos: [{ arquivo, legenda }]. Teclado: setas esquerda/direita trocam a foto.
 * A foto ampliada abre o arquivo original em nova aba.
 */
export default function GaleriaProjeto({ fotos, titulo }) {
  const [atual, setAtual] = useState(0)
  if (!fotos?.length) return null

  const total = fotos.length
  const ir = (i) => setAtual((i + total) % total)
  const foto = fotos[atual]

  function aoTeclar(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      ir(atual + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      ir(atual - 1)
    }
  }

  return (
    <section className="galeria" aria-label={`Fotos do projeto ${titulo}`} onKeyDown={aoTeclar}>
      <figure className="galeria__palco">
        <a href={foto.arquivo} target="_blank" rel="noreferrer" className="galeria__ampliar">
          <img
            key={foto.arquivo}
            src={foto.arquivo}
            alt={foto.legenda || `${titulo}: foto ${atual + 1}`}
            className="galeria__foto"
          />
          <span className="sr-only"> (abre a foto em tamanho original em nova aba)</span>
        </a>

        {total > 1 && (
          <>
            <button type="button" className="galeria__seta galeria__seta--anterior" onClick={() => ir(atual - 1)}>
              <span aria-hidden="true">←</span>
              <span className="sr-only">Foto anterior</span>
            </button>
            <button type="button" className="galeria__seta galeria__seta--proxima" onClick={() => ir(atual + 1)}>
              <span aria-hidden="true">→</span>
              <span className="sr-only">Próxima foto</span>
            </button>
          </>
        )}

        <figcaption className="galeria__legenda" aria-live="polite">
          <span className="galeria__contador">
            {String(atual + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          {foto.legenda}
        </figcaption>
      </figure>

      {total > 1 && (
        <ul className="galeria__miniaturas">
          {fotos.map((f, i) => (
            <li key={f.arquivo}>
              <button
                type="button"
                className="galeria__miniatura"
                aria-current={i === atual ? 'true' : undefined}
                onClick={() => ir(i)}
              >
                <img src={f.arquivo} alt="" loading="lazy" />
                <span className="sr-only">
                  Ver foto {i + 1}: {f.legenda}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
