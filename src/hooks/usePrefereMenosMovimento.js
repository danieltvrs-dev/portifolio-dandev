import { useEffect, useState } from 'react'

const CONSULTA = '(prefers-reduced-motion: reduce)'

// Retorna true quando o usuário pediu ao sistema para reduzir animações.
export function usePrefereMenosMovimento() {
  const [reduzir, setReduzir] = useState(() => window.matchMedia(CONSULTA).matches)

  useEffect(() => {
    const mq = window.matchMedia(CONSULTA)
    const aoMudar = () => setReduzir(mq.matches)
    mq.addEventListener('change', aoMudar)
    return () => mq.removeEventListener('change', aoMudar)
  }, [])

  return reduzir
}
