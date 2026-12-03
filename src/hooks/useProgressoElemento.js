import { useEffect } from 'react'

/**
 * Acompanha um elemento conforme a rolagem: chama aoMudar(p, px) no máximo 1x por quadro.
 * - px: quanto a "linha de leitura" (ancora × altura da tela) já avançou dentro do elemento
 * - p: o mesmo, de 0 a 1 em relação à altura do elemento
 * É reversível por natureza: rolar para cima diminui o progresso.
 */
export function useProgressoElemento(ref, aoMudar, { ancora = 0.65, ativo = true } = {}) {
  useEffect(() => {
    if (!ativo) return
    let quadro = 0

    function calcular() {
      quadro = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const px = window.innerHeight * ancora - r.top
      aoMudar(r.height > 0 ? Math.min(1, Math.max(0, px / r.height)) : 0, px)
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
  }, [ref, aoMudar, ancora, ativo])
}
