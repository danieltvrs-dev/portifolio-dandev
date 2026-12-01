import { useEffect, useRef, useState } from 'react'

/**
 * Faz o conteúdo aparecer suavemente quando entra na tela (uma vez só).
 * atraso: em ms, para escalonar itens de uma lista.
 * Com redução de movimento, o CSS mostra tudo sem deslocamento.
 */
export default function Revelar({ as: Tag = 'div', atraso = 0, className = '', style, children, ...resto }) {
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setVisivel(true)
      return
    }
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true)
          observador.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`revelar ${className}`}
      data-visivel={visivel}
      style={{ ...style, '--atraso': `${atraso}ms` }}
      {...resto}
    >
      {children}
    </Tag>
  )
}
