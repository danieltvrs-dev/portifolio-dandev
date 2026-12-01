import { useCallback, useRef } from 'react'

/**
 * Inclinação 3D sutil de um elemento seguindo o cursor sobre ele.
 * Escreve --incl-x / --incl-y (graus) e --brilho-x / --brilho-y (%, para reflexos).
 * Só reage a mouse; com redução de movimento não faz nada.
 */
export function useInclinacao3D(alvoRef, { maximo = 9, reduzir = false } = {}) {
  const quadro = useRef(0)

  const aoMover = useCallback(
    (e) => {
      if (reduzir || e.pointerType !== 'mouse') return
      const el = alvoRef.current
      if (!el) return
      const { clientX, clientY } = e
      cancelAnimationFrame(quadro.current)
      quadro.current = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const x = (clientX - r.left) / r.width - 0.5
        const y = (clientY - r.top) / r.height - 0.5
        el.style.setProperty('--incl-y', `${(x * maximo * 2).toFixed(2)}deg`)
        el.style.setProperty('--incl-x', `${(-y * maximo * 2).toFixed(2)}deg`)
        el.style.setProperty('--brilho-x', `${((x + 0.5) * 100).toFixed(1)}%`)
        el.style.setProperty('--brilho-y', `${((y + 0.5) * 100).toFixed(1)}%`)
      })
    },
    [alvoRef, maximo, reduzir]
  )

  const aoSair = useCallback(() => {
    cancelAnimationFrame(quadro.current)
    const el = alvoRef.current
    if (!el) return
    ;['--incl-x', '--incl-y', '--brilho-x', '--brilho-y'].forEach((v) => el.style.removeProperty(v))
  }, [alvoRef])

  return { aoMover, aoSair }
}
