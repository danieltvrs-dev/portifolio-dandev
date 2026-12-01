import { createContext, useContext } from 'react'

// Fase da tela de entrada: 'ativa' | 'revelando' | 'concluida'.
// Permite que componentes da Home esperem a intro sair antes de animar.
export const IntroContext = createContext('concluida')

export function useFaseIntro() {
  return useContext(IntroContext)
}
