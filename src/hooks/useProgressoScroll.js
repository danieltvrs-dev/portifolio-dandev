import { useEffect } from 'react'

const ALTURA_CABECALHO = 64

/**
 * Progresso (0 a 1) da rolagem dentro de um contêiner alto com um "palco" sticky.
 * 0 = o contêiner acabou de encostar no cabeçalho; 1 = o palco está prestes a soltar.
 * Chama aoMudar(p) no máximo uma vez por quadro.
 */
export function useProgressoScroll(contenedorRef, aoMudar, ativo = true) {
  useEffect(() => {
    if (!ativo) return
    let quadro = 0

    function calcular() {
      quadro = 0
      const el = contenedorRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const palco = window.innerHeight - ALTURA_CABECALHO
      const percurso = r.height - palco
      const p = percurso > 0 ? (ALTURA_CABECALHO - r.top) / percurso : 0
      aoMudar(Math.min(1, Math.max(0, p)))
    }

    function agendar() {
      if (!quadro) quadro = requestAnimationFrame(calcular)
    }

    calcular()
    window.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)
    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
    }
  }, [contenedorRef, aoMudar, ativo])
}
