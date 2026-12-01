import { useEffect, useState } from 'react'

/**
 * true enquanto o elemento está visível na tela.
 * Diferente do Revelar (que aparece uma vez), aqui o valor volta a false ao sair,
 * então a animação se repete rolando para baixo e para cima.
 */
export function useNaTela(ref, { margem = '0px 0px -12% 0px', limite = 0.15 } = {}) {
  const [naTela, setNaTela] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setNaTela(true)
      return
    }
    const observador = new IntersectionObserver(([e]) => setNaTela(e.isIntersecting), {
      rootMargin: margem,
      threshold: limite,
    })
    observador.observe(el)
    return () => observador.disconnect()
  }, [ref, margem, limite])

  return naTela
}
