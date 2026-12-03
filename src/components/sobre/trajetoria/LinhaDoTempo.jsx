import { useCallback, useRef } from 'react'
import { experiencias } from '../../../data/experiencias.js'
import { useProgressoElemento } from '../../../hooks/useProgressoElemento.js'
import { usePrefereMenosMovimento } from '../../../hooks/usePrefereMenosMovimento.js'
import ItemExperiencia from './ItemExperiencia.jsx'
import './trajetoria.css'

/**
 * Trajetória profissional: continuação da seção "Sobre mim", depois do notebook.
 * A linha central é desenhada conforme a rolagem; cada experiência "acende"
 * quando a linha chega ao seu ponto (e apaga ao rolar para cima).
 */
export default function LinhaDoTempo() {
  const reduzir = usePrefereMenosMovimento()
  const blocoRef = useRef(null)
  const listaRef = useRef(null)
  const itensRef = useRef([])

  const aoMudar = useCallback((p, px) => {
    const bloco = blocoRef.current
    const lista = listaRef.current
    if (!bloco || !lista) return
    bloco.dataset.ativo = String(px > 0)
    // progresso da linha medido na própria lista (do primeiro ao último ponto)
    const r = lista.getBoundingClientRect()
    const andou = window.innerHeight * 0.65 - r.top
    lista.style.setProperty('--linha', Math.min(1, Math.max(0, andou / r.height)).toFixed(4))
    itensRef.current.forEach((item) => {
      if (!item) return
      const ponto = item.offsetTop + 28
      item.dataset.ativo = String(andou >= ponto)
    })
  }, [])

  useProgressoElemento(blocoRef, aoMudar, { ativo: !reduzir })

  if (experiencias.length === 0) return null

  return (
    <div
      ref={blocoRef}
      className={`trajetoria${reduzir ? ' trajetoria--estatica' : ''}`}
      data-ativo="false"
      aria-labelledby="trajetoria-titulo"
      role="region"
    >
      <header className="trajetoria__cabecalho">
        <p className="trajetoria__rotulo">Minha trajetória</p>
        <h3 id="trajetoria-titulo" className="trajetoria__titulo">
          Experiência profissional
        </h3>
        <p className="trajetoria__subtitulo">
          Cada experiência contribui para construir quem sou e o profissional que desejo me tornar.
        </p>
      </header>

      <div ref={listaRef} className="linha">
        <span className="linha__trilho" aria-hidden="true">
          <span className="linha__progresso" />
        </span>
        <ol className="linha__lista">
          {experiencias.map((exp, i) => (
            <ItemExperiencia
              key={exp.id}
              ref={(el) => (itensRef.current[i] = el)}
              exp={exp}
              lado={i % 2 === 0 ? 'esquerda' : 'direita'}
            />
          ))}
        </ol>
      </div>
    </div>
  )
}
