import { createContext, useContext } from 'react'

// Seção da Home visível no momento (para destacar o item do menu).
export const SecaoAtivaContext = createContext({ ativa: null, setAtiva: () => {} })

export function useSecaoAtiva() {
  return useContext(SecaoAtivaContext)
}
