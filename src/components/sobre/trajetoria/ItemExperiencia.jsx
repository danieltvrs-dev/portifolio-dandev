import { forwardRef } from 'react'
import LogoInstituicao from './LogoInstituicao.jsx'

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

function mesAno(aaaaMm) {
  const [ano, mes] = aaaaMm.split('-').map(Number)
  return `${MESES[mes - 1]} ${ano}`
}

// Duração calculada a partir das datas (para a atual, até hoje)
function duracao(inicio, fim) {
  const [ai, mi] = inicio.split('-').map(Number)
  const hoje = new Date()
  const [af, mf] = fim ? fim.split('-').map(Number) : [hoje.getFullYear(), hoje.getMonth() + 1]
  const total = (af - ai) * 12 + (mf - mi) + 1
  const anos = Math.floor(total / 12)
  const meses = total % 12
  const partes = []
  if (anos) partes.push(`${anos} ${anos === 1 ? 'ano' : 'anos'}`)
  if (meses) partes.push(`${meses} ${meses === 1 ? 'mês' : 'meses'}`)
  return partes.join(' e ')
}

/**
 * Uma experiência na linha do tempo. lado: 'esquerda' | 'direita'.
 * O "data-ativo" é ligado/desligado pela CinemaSobre conforme a rolagem (dentro da tela).
 */
const ItemExperiencia = forwardRef(function ItemExperiencia({ exp, lado }, ref) {
  const periodo = `${mesAno(exp.inicio)} – ${exp.fim ? mesAno(exp.fim) : 'atual'}`

  return (
    <li ref={ref} className={`marco marco--${lado}`} data-ativo="false">
      <span className="marco__ponto" aria-hidden="true" />

      <article className="marco__cartao" aria-labelledby={`exp-${exp.id}`}>
        <div className="marco__logos">
          {exp.logos.map((l) => (
            <LogoInstituicao key={l.nome} nome={l.nome} arquivo={l.arquivo} />
          ))}
        </div>

        <p className="marco__periodo">
          <time dateTime={exp.inicio}>{periodo}</time>
          <span aria-hidden="true"> · </span>
          {duracao(exp.inicio, exp.fim)}
        </p>
        <h4 id={`exp-${exp.id}`} className="marco__cargo">
          {exp.cargo}
        </h4>
        <p className="marco__organizacao">
          {exp.organizacao}
          {exp.vinculo && <span className="marco__vinculo"> — {exp.vinculo}</span>}
        </p>
        {exp.local && <p className="marco__local">{exp.local}</p>}
        <p className="marco__descricao">{exp.descricao}</p>

        {exp.parceiros?.length > 0 && (
          <div className="marco__parceiros">
            <span className="marco__parceiros-rotulo">Parceria institucional</span>
            {exp.parceiros.map((p) => (
              <LogoInstituicao key={p.nome} nome={p.nome} arquivo={p.arquivo} pequeno />
            ))}
          </div>
        )}
      </article>
    </li>
  )
})

export default ItemExperiencia
