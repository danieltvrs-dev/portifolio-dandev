import { memo, useMemo, useRef } from 'react'
import { arquivos } from './arquivos.js'
import { tokenizar, linhasVisiveis } from './tokenizar.js'
import { useDigitacao } from './useDigitacao.js'
import { usePrefereMenosMovimento } from '../../../hooks/usePrefereMenosMovimento.js'
import { useFaseIntro } from '../../../contexts/IntroContext.js'
import './editor.css'

const LINHAS_NA_TELA = 14

// Tokens calculados uma vez só por arquivo
const TOKENS = arquivos.map((a) => tokenizar(a.texto, a.linguagem))

const ICONES = { js: 'JS', css: '#', py: 'PY', sql: 'DB', html: '<>' }

/**
 * Editor de código decorativo que "digita sozinho" no fundo da Home.
 * Puramente visual: escondido de leitores de tela e sem receber cliques.
 */
function EditorCodigo({ className = '' }) {
  const raizRef = useRef(null)
  const reduzir = usePrefereMenosMovimento()
  const ativo = useFaseIntro() !== 'ativa'
  const { indice, n, trocando } = useDigitacao(arquivos, raizRef, { reduzir, ativo })

  const arquivo = arquivos[indice]
  const linhas = useMemo(() => linhasVisiveis(TOKENS[indice], n), [indice, n])
  const ultima = linhas[linhas.length - 1]
  const coluna = ultima.reduce((soma, tok) => soma + tok.v.length, 0) + 1
  const rolagem = Math.max(0, linhas.length - (LINHAS_NA_TELA - 3))

  // Abas: o arquivo atual e os dois abertos antes dele
  const abas = [indice - 2, indice - 1, indice].map((i) => (i + arquivos.length) % arquivos.length)

  return (
    <div ref={raizRef} className={`editor-fundo ${className}`} aria-hidden="true">
      <div className="editor">
        <div className="editor__barra">
          <span className="editor__botoes">
            <span />
            <span />
            <span />
          </span>
          <span className="editor__titulo">portfolio — {arquivo.nome}</span>
        </div>

        <div className="editor__abas">
          {abas.map((i) => (
            <span key={`${i}-${indice}`} className={`editor__aba${i === indice ? ' editor__aba--ativa' : ''}`}>
              <span className={`editor__icone editor__icone--${arquivos[i].linguagem}`}>
                {ICONES[arquivos[i].linguagem]}
              </span>
              {arquivos[i].nome}
            </span>
          ))}
        </div>

        <div className={`editor__corpo${trocando ? ' editor__corpo--trocando' : ''}`}>
          <div className="editor__rolagem" style={{ '--rolagem': rolagem }}>
            <ol className="editor__numeros">
              {linhas.map((_, i) => (
                <li key={i} className={i === linhas.length - 1 ? 'editor__numero--atual' : undefined}>
                  {i + 1}
                </li>
              ))}
            </ol>
            <pre className="editor__codigo">
              {linhas.map((linha, i) => (
                <div key={i} className={`editor__linha${i === linhas.length - 1 ? ' editor__linha--atual' : ''}`}>
                  {linha.map((tok, j) => (
                    <span key={j} className={`s-${tok.t}`}>
                      {tok.v}
                    </span>
                  ))}
                  {i === linhas.length - 1 && <span className="editor__cursor" />}
                  {'​'}
                </div>
              ))}
            </pre>
          </div>
        </div>

        <div className="editor__status">
          <span>
            Ln {linhas.length}, Col {coluna}
          </span>
          <span>Espaços: 2</span>
          <span>UTF-8</span>
          <span>{arquivo.rotulo}</span>
        </div>
      </div>
    </div>
  )
}

export default memo(EditorCodigo)
