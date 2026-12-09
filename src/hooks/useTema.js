import { useEffect, useState } from 'react'

// O tema inicial é definido pelo script do index.html, antes da primeira pintura.
export function useTema() {
  const [tema, setTema] = useState(() => document.documentElement.dataset.tema)

  useEffect(() => {
    document.documentElement.dataset.tema = tema
  }, [tema])

  // Só a escolha feita no botão é salva
  function alternar() {
    const novo = tema === 'escuro' ? 'claro' : 'escuro'
    setTema(novo)
    try {
      localStorage.setItem('tema-escolhido', novo)
    } catch {
      /* localStorage indisponível: a escolha vale só nesta visita */
    }
  }

  return { tema, alternar }
}
