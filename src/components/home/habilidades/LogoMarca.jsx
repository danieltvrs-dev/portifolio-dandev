import { MARCAS } from './marcas.js'

/**
 * Uma "marca patrocinadora": logo oficial (monocromático, na cor do tema) + nome.
 * Tecnologia sem logo cadastrado aparece só com o nome, em destaque.
 * indice: posição no grupo, para a entrada escalonada.
 */
export default function LogoMarca({ nome, indice = 0 }) {
  const marca = MARCAS[nome]

  return (
    <li className="marca" style={{ '--i': indice, '--escala': marca?.escala ?? 1 }}>
      {marca ? (
        <svg
          className="marca__logo"
          viewBox={marca.viewBox}
          role="img"
          aria-label={`Logo ${marca.titulo}`}
          fill="currentColor"
        >
          <path d={marca.d} fillRule={marca.regraPreenchimento} clipRule={marca.regraPreenchimento} />
        </svg>
      ) : (
        <span className="marca__sem-logo" aria-hidden="true">
          {nome.slice(0, 2)}
        </span>
      )}
      <span className="marca__nome">{nome}</span>
    </li>
  )
}
