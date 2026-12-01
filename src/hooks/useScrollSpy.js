import { useEffect } from 'react'

/**
 * Observa as seções (por id) e avisa qual está no meio da tela.
 * Usa IntersectionObserver; o único listener de scroll só verifica (1x por quadro)
 * se a página chegou ao fim, para marcar a última seção mesmo quando ela é curta.
 */
export function useScrollSpy(ids, aoMudar) {
  useEffect(() => {
    const elementos = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elementos.length) return

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting && !noFim()) aoMudar(e.target.id)
        })
      },
      // Faixa fina um pouco acima do meio da tela
      { rootMargin: '-40% 0px -55% 0px' }
    )
    elementos.forEach((el) => observador.observe(el))

    function noFim() {
      return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    }

    let quadro = 0
    function aoRolar() {
      if (quadro) return
      quadro = requestAnimationFrame(() => {
        quadro = 0
        if (noFim()) aoMudar(ids[ids.length - 1])
      })
    }
    window.addEventListener('scroll', aoRolar, { passive: true })

    return () => {
      observador.disconnect()
      window.removeEventListener('scroll', aoRolar)
      cancelAnimationFrame(quadro)
      aoMudar(null)
    }
  }, [ids, aoMudar])
}
