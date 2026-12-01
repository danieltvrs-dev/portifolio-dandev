// Realce de sintaxe simples (sem biblioteca): divide o código em tokens com tipo.
// Tipos: kw (palavra-chave), str, num, com (comentário), fn (função), tipo, tag,
//        attr, prop, sel (seletor CSS), pun (pontuação), txt, nl (quebra de linha)

const PALAVRAS = {
  js: 'import export default function return const let var from if else for while new async await true false null undefined typeof of in class extends',
  py: 'import from as def return if else elif for while in not and or is None True False class with try except lambda print',
  sql: 'SELECT FROM JOIN ON WHERE GROUP BY HAVING ORDER LIMIT AS AND OR DESC ASC INSERT INTO VALUES UPDATE SET DELETE COUNT SUM AVG',
  css: 'var',
  html: '',
}

const REGRAS = {
  js: [
    ['com', /\/\/[^\n]*/y],
    ['str', /`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/y],
    ['tag', /<\/?[A-Za-z][\w.]*|\/>/y],
    ['attr', /[A-Za-z]+(?==["{])/y],
  ],
  py: [
    ['str', /"""[\s\S]*?"""/y],
    ['com', /#[^\n]*/y],
    ['str', /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/y],
  ],
  sql: [
    ['com', /--[^\n]*/y],
    ['str', /'(?:''|[^'])*'/y],
  ],
  css: [
    ['com', /\/\*[\s\S]*?\*\//y],
    ['sel', /[.#:][A-Za-z][\w-]*(?=[^;\n]*\{)/y],
    ['kw', /@[\w-]+/y],
    ['prop', /[a-z-]+(?=\s*:)/y],
    ['tipo', /--[\w-]+/y],
  ],
  html: [
    ['com', /<!--[\s\S]*?-->/y],
    ['tag', /<!?\/?[A-Za-z][\w-]*|\/?>/y],
    ['attr', /[a-z-]+(?==)/y],
    ['str', /"[^"]*"/y],
  ],
}

const NUMERO = /\d+(?:\.\d+)?(?:px|rem|em|ms|s|%)?/y
const IDENT = /[A-Za-z_$][\w$]*/y

function casar(regex, texto, i) {
  regex.lastIndex = i
  const m = regex.exec(texto)
  return m ? m[0] : null
}

export function tokenizar(texto, linguagem) {
  const regras = REGRAS[linguagem] ?? []
  const palavras = new Set((PALAVRAS[linguagem] ?? '').split(' '))
  const tokens = []
  let i = 0

  const empurrar = (t, v) => {
    // Quebras de linha viram tokens próprios (facilita montar as linhas)
    v.split('\n').forEach((parte, k) => {
      if (k > 0) tokens.push({ t: 'nl', v: '\n' })
      if (parte) tokens.push({ t, v: parte })
    })
  }

  while (i < texto.length) {
    let achou = null
    for (const [tipo, regex] of regras) {
      const v = casar(regex, texto, i)
      if (v) {
        achou = [tipo, v]
        break
      }
    }

    if (!achou) {
      const num = /\d/.test(texto[i]) ? casar(NUMERO, texto, i) : null
      const id = !num ? casar(IDENT, texto, i) : null
      if (num) {
        achou = ['num', num]
      } else if (id) {
        const depois = texto.slice(i + id.length).match(/^\s*(.)/)?.[1]
        let tipo = 'txt'
        if (palavras.has(id)) tipo = 'kw'
        else if (depois === '(') tipo = 'fn'
        else if (/^[A-Z]/.test(id) && linguagem !== 'sql') tipo = 'tipo'
        else if (linguagem === 'html') tipo = 'txt'
        achou = [tipo, id]
      } else if (texto[i] === '\n') {
        achou = ['nl', '\n']
      } else if (/\s/.test(texto[i])) {
        achou = ['txt', texto.slice(i).match(/^[^\S\n]+/)[0]]
      } else {
        achou = ['pun', texto[i]]
      }
    }

    empurrar(achou[0], achou[1])
    i += achou[1].length
  }
  return tokens
}

/**
 * Monta as linhas visíveis com os primeiros `n` caracteres do código.
 * Retorna [[{t, v}, ...], ...] — uma lista de tokens por linha.
 */
export function linhasVisiveis(tokens, n) {
  const linhas = [[]]
  let restante = n
  for (const tok of tokens) {
    if (restante <= 0) break
    if (tok.t === 'nl') {
      linhas.push([])
      restante -= 1
      continue
    }
    const v = tok.v.length <= restante ? tok.v : tok.v.slice(0, restante)
    linhas[linhas.length - 1].push({ t: tok.t, v })
    restante -= v.length
  }
  return linhas
}
