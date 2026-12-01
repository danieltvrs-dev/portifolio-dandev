import { useEffect, useRef, useState } from 'react'

// Tempos (ms)
const PAUSA_FIM_ARQUIVO = 2200 // "relendo" o arquivo pronto
const DURACAO_TROCA = 450 // transição entre arquivos
const PAUSA_NOVO_ARQUIVO = 700 // olhando o arquivo novo antes de digitar

/**
 * Planeja quanto esperar antes de cada caractere, imitando uma pessoa digitando:
 * velocidade variável, pausa entre palavras, pausa maior ao trocar de linha,
 * às vezes uma pausa longa ("pensando") e indentação instantânea (como num editor).
 */
function planejar(texto) {
  const atrasos = []
  let inicioDeLinha = false
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i]
    const anterior = texto[i - 1]

    if (inicioDeLinha && c === ' ') {
      atrasos.push(0) // auto-indentação
      continue
    }
    inicioDeLinha = false

    let espera = 24 + Math.random() * 36
    if (anterior === ' ') espera += 10 + Math.random() * 28
    if (anterior === '\n') espera += 110 + Math.random() * 190
    if (anterior === ' ' && Math.random() < 0.03) espera += 450 + Math.random() * 700
    atrasos.push(espera)

    if (c === '\n') inicioDeLinha = true
  }
  return atrasos
}

/**
 * Controla a digitação em ciclo pelos arquivos.
 * Retorna { indice, n, trocando }: arquivo atual, caracteres já digitados e
 * se está na transição para o próximo arquivo.
 * Pausa sozinho quando o editor sai da tela ou a aba fica oculta.
 * Com redução de movimento, mostra o primeiro arquivo inteiro, parado.
 * ativo: só começa a digitar quando true (ex.: depois da intro).
 */
export function useDigitacao(arquivos, alvoRef, { reduzir, ativo = true }) {
  const [estado, setEstado] = useState({ indice: 0, n: 0, trocando: false })
  const planos = useRef(arquivos.map((a) => planejar(a.texto)))

  useEffect(() => {
    if (reduzir) {
      setEstado({ indice: 0, n: arquivos[0].texto.length, trocando: false })
      return
    }
    if (!ativo) return // espera a tela de entrada sair

    let timer = 0
    let vivo = true
    let visivel = true
    let suspenso = false
    let proximo = null // próxima ação agendada
    const s = { indice: 0, n: 0 }

    function agendar(acao, espera) {
      proximo = acao
      timer = setTimeout(() => {
        if (!vivo) return
        if (!visivel || document.hidden) {
          suspenso = true // retoma quando voltar a aparecer
          return
        }
        proximo = null
        acao()
      }, espera)
    }

    function digitar() {
      const { texto } = arquivos[s.indice]
      const atrasos = planos.current[s.indice]

      if (s.n < texto.length) {
        let n = s.n + 1
        while (n < texto.length && atrasos[n] === 0) n++ // indentação de uma vez
        s.n = n
        setEstado({ indice: s.indice, n, trocando: false })
        agendar(digitar, atrasos[n] ?? 0)
        return
      }

      // Arquivo pronto: pausa, transição e abre o próximo
      agendar(() => {
        setEstado({ indice: s.indice, n: s.n, trocando: true })
        agendar(() => {
          s.indice = (s.indice + 1) % arquivos.length
          s.n = 0
          planos.current[s.indice] = planejar(arquivos[s.indice].texto) // ritmo novo a cada volta
          setEstado({ indice: s.indice, n: 0, trocando: false })
          agendar(digitar, PAUSA_NOVO_ARQUIVO)
        }, DURACAO_TROCA)
      }, PAUSA_FIM_ARQUIVO)
    }

    function retomar() {
      if (suspenso && visivel && !document.hidden && proximo) {
        suspenso = false
        const acao = proximo
        proximo = null
        acao()
      }
    }

    const observador = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting
      retomar()
    })
    if (alvoRef.current) observador.observe(alvoRef.current)
    document.addEventListener('visibilitychange', retomar)

    agendar(digitar, 900)

    return () => {
      vivo = false
      clearTimeout(timer)
      observador.disconnect()
      document.removeEventListener('visibilitychange', retomar)
    }
  }, [arquivos, alvoRef, reduzir, ativo])

  return estado
}
