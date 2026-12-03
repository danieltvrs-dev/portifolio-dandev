import { experiencias } from '../../../data/experiencias.js'
import ItemExperiencia from './ItemExperiencia.jsx'
import './trajetoria.css'

/**
 * Trajetória profissional DENTRO da tela do notebook, logo abaixo do "Sobre mim".
 * Não tem animação própria: a CinemaSobre move o conteúdo da tela conforme a rolagem
 * e, a cada quadro, desenha a linha (--linha) e acende os marcos (data-ativo),
 * usando os elementos registrados em `controle`.
 */
export default function TrajetoriaTela({ controle }) {
  if (experiencias.length === 0) return null

  return (
    <section className="trajetoria" aria-labelledby="trajetoria-titulo">
      <header className="trajetoria__cabecalho">
        <p className="trajetoria__rotulo">Minha trajetória</p>
        <h3 id="trajetoria-titulo" className="trajetoria__titulo">
          Experiência profissional
        </h3>
        <p className="trajetoria__subtitulo">
          Cada experiência contribui para construir quem sou e o profissional que desejo me tornar.
        </p>
      </header>

      <div ref={(el) => (controle.current.linha = el)} className="linha">
        <span className="linha__trilho" aria-hidden="true">
          <span className="linha__progresso" />
        </span>
        <ol className="linha__lista">
          {experiencias.map((exp, i) => (
            <ItemExperiencia
              key={exp.id}
              ref={(el) => (controle.current.itens[i] = el)}
              exp={exp}
              lado={i % 2 === 0 ? 'esquerda' : 'direita'}
            />
          ))}
        </ol>
      </div>
    </section>
  )
}
