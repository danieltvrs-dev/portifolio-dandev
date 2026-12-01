import { useCallback, useEffect, useRef } from 'react'

// Parâmetros físicos (unidades: radianos e segundos)
const RIGIDEZ = 14 // "gravidade/comprimento": define a frequência do balanço (~0,6 Hz)
const AMORTECIMENTO = 1.1 // atrito do ar: quanto maior, mais rápido volta ao repouso
const VENTO = 0.22 // brisa contínua para o crachá nunca ficar parado
const VEL_MAXIMA = 0.45 // limita o balanço (no máximo ~7°)
const EMPURRAO_MOUSE = 0.012 // quanto o movimento do mouse por perto empurra o crachá
const ALCANCE_MOUSE = 520 // distância (px) em que o mouse ainda influencia
const IMPULSO_ENTRADA = 0.32 // balanço ao "chegar" do topo da tela
const GRAUS = 180 / Math.PI

const limitar = (v, max) => Math.max(-max, Math.min(max, v))

/**
 * Pêndulo amortecido que gira um elemento em torno do ponto de suspensão.
 * Escreve no elemento:
 *   --angulo  rotação do conjunto (cordão + crachá)
 *   --flexao  pequena dobra na presilha, atrasada em relação ao cordão (simula tensão)
 * Pausa quando o elemento sai da tela e não roda com redução de movimento.
 */
export function usePenduloFisico(alvoRef, { ativo, reduzir }) {
  const estado = useRef({ ang: 0, vel: 0, atraso: 0, t: 0 })

  const empurrar = useCallback((impulso) => {
    const s = estado.current
    s.vel = limitar(s.vel + impulso, VEL_MAXIMA)
  }, [])

  // Laço de animação
  useEffect(() => {
    const el = alvoRef.current
    if (!el) return
    if (!ativo || reduzir) {
      el.style.setProperty('--angulo', '0deg')
      el.style.setProperty('--flexao', '0deg')
      return
    }

    const s = estado.current
    s.vel = IMPULSO_ENTRADA
    let quadro = 0
    let anterior = 0
    let rodando = false
    let visivel = true

    function passo(agora) {
      if (!visivel) {
        rodando = false
        return
      }
      const dt = Math.min((agora - anterior) / 1000, 1 / 30)
      anterior = agora
      s.t += dt

      const vento = VENTO * (Math.sin(s.t * 1.3) + 0.6 * Math.sin(s.t * 0.7 + 1))
      const aceleracao = -RIGIDEZ * s.ang - AMORTECIMENTO * s.vel + vento
      s.vel = limitar(s.vel + aceleracao * dt, VEL_MAXIMA)
      s.ang += s.vel * dt
      s.atraso += (s.ang - s.atraso) * Math.min(1, dt * 6)

      el.style.setProperty('--angulo', `${(s.ang * GRAUS).toFixed(3)}deg`)
      el.style.setProperty('--flexao', `${((s.atraso - s.ang) * GRAUS * 0.9).toFixed(3)}deg`)
      quadro = requestAnimationFrame(passo)
    }

    function iniciar() {
      if (rodando) return
      rodando = true
      anterior = performance.now()
      quadro = requestAnimationFrame(passo)
    }

    const observador = new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting
      if (visivel) iniciar()
    })
    observador.observe(el)
    iniciar()

    return () => {
      cancelAnimationFrame(quadro)
      observador.disconnect()
    }
  }, [alvoRef, ativo, reduzir])

  // Inércia: o movimento do mouse por perto "empurra" o crachá
  useEffect(() => {
    if (!ativo || reduzir) return
    let ultimoX = null
    let ultimoT = 0

    function aoMover(e) {
      if (e.pointerType !== 'mouse') return
      const agora = e.timeStamp
      if (ultimoX !== null && agora > ultimoT) {
        const el = alvoRef.current
        if (el) {
          const r = el.getBoundingClientRect()
          const cx = r.left + r.width / 2
          const cy = r.top + r.height * 0.7
          const distancia = Math.hypot(e.clientX - cx, e.clientY - cy)
          const fator = Math.max(0, 1 - distancia / ALCANCE_MOUSE)
          if (fator > 0) {
            const velocidadeX = (e.clientX - ultimoX) / (agora - ultimoT) // px/ms
            empurrar(-velocidadeX * EMPURRAO_MOUSE * fator)
          }
        }
      }
      ultimoX = e.clientX
      ultimoT = agora
    }

    window.addEventListener('pointermove', aoMover, { passive: true })
    return () => window.removeEventListener('pointermove', aoMover)
  }, [alvoRef, ativo, reduzir, empurrar])

  return { empurrar }
}
