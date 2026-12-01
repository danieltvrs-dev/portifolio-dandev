import { marcaDe } from './home/habilidades/marcas.js'

// Etiqueta de tecnologia: logo oficial (se houver) + nome. Segue a cor do tema.
export default function TecnologiaTag({ nome, grande = false }) {
  const marca = marcaDe(nome)
  return (
    <li className={`tec${grande ? ' tec--grande' : ''}`}>
      {marca && (
        <svg className="tec__logo" viewBox={marca.viewBox} fill="currentColor" aria-hidden="true">
          <path d={marca.d} fillRule={marca.regraPreenchimento} clipRule={marca.regraPreenchimento} />
        </svg>
      )}
      {nome}
    </li>
  )
}
