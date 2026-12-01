import { useEffect } from 'react'

// Atualiza o título da aba para o usuário saber em que página está.
export function useTitulo(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | dandev` : 'dandev | Portfólio'
  }, [titulo])
}
