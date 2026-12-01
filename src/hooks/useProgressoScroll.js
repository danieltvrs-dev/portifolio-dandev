import { useEffect } from 'react'

/**
 * Progresso (0 a 1) da rolagem por um contêiner alto que tem um "palco" sticky.
 * 0 = o topo do contêiner acabou de aparecer na parte de baixo da tela
 *     (a animação já começa enquanto a seção sobe);
 * 1 = o fim do contêiner chegou à parte de baixo da tela (o palco vai soltar).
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
      const p = r.height > 0 ? (window.innerHeight - r.top) / r.height : 0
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
