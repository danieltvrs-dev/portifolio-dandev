import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Notebook3D from './Notebook3D.jsx'
import TelaEditor from './TelaEditor.jsx'
import TelaSobre from './TelaSobre.jsx'
import { quadroDaCena, PONTO_SOBRE } from './linhaDoTempo.js'
import { tokenizar, linhasVisiveis } from '../home/editor/tokenizar.js'
import { useProgressoScroll } from '../../hooks/useProgressoScroll.js'
import { usePrefereMenosMovimento } from '../../hooks/usePrefereMenosMovimento.js'
import './cinema.css'

// Código do "Hello, World!" montado com os dados reais do perfil
function montarCodigo(perfil) {
  return `// sobre-mim.js
const dev = {
  nome: "${perfil.nome}",
  formacao: "${perfil.formacao}",
  objetivo: "${perfil.objetivo}",
  proximoPasso: "${perfil.especializacao}",
}

function apresentar(pessoa) {
  console.log("Hello, World!")
  console.log(\`Eu sou \${pessoa.nome}.\`)
  console.log("Olá, descubra mais sobre mim!")
}

apresentar(dev)`
}

/**
 * Cena cinematográfica controlada pela rolagem:
 * notebook entra girando -> abre -> câmera entra na tela -> código é digitado
 * -> "Hello, World!" no terminal -> a tela abre a página "Sobre mim".
 * Tudo em CSS 3D, sem vídeo. Com redução de movimento, mostra só a página, parada.
 */
export default function CinemaSobre({ perfil }) {
  const reduzir = usePrefereMenosMovimento()
  const rolagemRef = useRef(null)
  const palcoRef = useRef(null)
  const notebookRef = useRef(null)
  const tampaRef = useRef(null)
  const telaRef = useRef(null)
  const telaCheiaRef = useRef(null)
  // Elementos da página dentro da tela (registrados pela TelaSobre/TrajetoriaTela)
  const controle = useRef({ janela: null, conteudo: null, sobre: null, linha: null, itens: [] })
  const reduzirRef = useRef(reduzir)
  reduzirRef.current = reduzir

  // Move o conteúdo da tela (Sobre mim -> trajetória), desenha a linha e acende os marcos.
  // fracao: 0 = topo (Sobre mim), 1 = fim da trajetória. Reversível.
  const rolarTela = useCallback((fracao) => {
    const c = controle.current
    if (!c.janela || !c.conteudo || !c.sobre) return
    const alturaJanela = c.janela.clientHeight
    c.sobre.style.minHeight = `${alturaJanela}px` // o "Sobre mim" ocupa a tela toda no início
    const maximo = Math.max(0, c.conteudo.offsetHeight - alturaJanela)
    const desloc = fracao * maximo
    c.conteudo.style.transform = `translate3d(0, ${(-desloc).toFixed(1)}px, 0)`

    if (!c.linha) return
    // Medidas de layout (offsetTop), imunes à escala aplicada à tela.
    // "Linha de leitura": de 70% da janela até o rodapé dela no fim da rolagem,
    // para a linha terminar completa. Relativa ao topo da linha.
    const leitura = desloc + alturaJanela * (0.7 + 0.3 * fracao) - c.linha.offsetTop
    const altura = c.linha.offsetHeight || 1
    c.linha.style.setProperty('--linha', Math.min(1, Math.max(0, leitura / altura)).toFixed(4))
    c.itens.forEach((item) => {
      if (!item) return
      item.dataset.ativo = String(leitura >= item.offsetTop + 28)
    })
  }, [])

  const codigo = useMemo(() => montarCodigo(perfil), [perfil])
  const tokens = useMemo(() => tokenizar(codigo, 'js'), [codigo])

  // Só o que muda o conteúdo vira estado (poucas renderizações);
  // as transformações vão direto para o estilo dos elementos.
  const [n, setN] = useState(0)
  const [terminal, setTerminal] = useState(false)
  const [sobreAtivo, setSobreAtivo] = useState(false)
  const ultimo = useRef({ n: -1, terminal: null, sobre: null })

  const aplicar = useCallback(
    (p) => {
      const palco = palcoRef.current
      const tela = telaRef.current
      if (!palco || !tela || !notebookRef.current) return

      const W = tela.offsetWidth
      const H = tela.offsetHeight
      const vw = palco.clientWidth
      const vh = palco.clientHeight
      const q = quadroDaCena(p, { W, H, D: W * 0.66, vw, vh })

      notebookRef.current.style.transform = q.notebook
      notebookRef.current.style.visibility = q.telaCheia >= 1 ? 'hidden' : 'visible'
      tampaRef.current.style.transform = q.tampa

      palco.style.setProperty('--aparecer', q.aparecer.toFixed(3))
      palco.style.setProperty('--luz', q.luz.toFixed(3))
      palco.style.setProperty('--tela-cheia', q.telaCheia.toFixed(3))
      palco.style.setProperty('--sobre', q.sobre.toFixed(3))
      palco.style.setProperty('--progresso-cena', p.toFixed(4))
      // Iluminação sincronizada: abre a tampa -> mais luz; gira -> reflexo corre na superfície
      palco.style.setProperty('--abertura', q.abertura.toFixed(3))
      palco.style.setProperty('--aproximacao', q.aproximacao.toFixed(3))
      palco.style.setProperty('--reflexo-x', (25 + ((q.giro + 40) / 40) * 50).toFixed(1))

      // No celular a tela fica estreita: depois que a câmera entra,
      // ela cresce na altura para o conteúdo caber com letra legível.
      const estreito = vw < 720
      const crescer = estreito ? Math.min(1, Math.max(0, (p - q.fimTelaCheia) / 0.04)) : 0
      const altura = q.telaAltura + (Math.max(q.telaAltura, vh * 0.8) - q.telaAltura) * crescer
      const telaCheia = telaCheiaRef.current
      telaCheia.style.width = `${q.telaLargura}px`
      telaCheia.style.height = `${altura}px`

      // Depois do "Sobre mim", a tela vira uma janela que rola até a trajetória
      if (!reduzirRef.current) rolarTela(q.rolagemInterna)

      const nn = Math.round(q.digitado * codigo.length)
      if (nn !== ultimo.current.n) {
        ultimo.current.n = nn
        setN(nn)
      }
      const t = q.terminal > 0
      if (t !== ultimo.current.terminal) {
        ultimo.current.terminal = t
        setTerminal(t)
      }
      const s = q.sobre > 0.5
      if (s !== ultimo.current.sobre) {
        ultimo.current.sobre = s
        setSobreAtivo(s)
      }
    },
    [codigo.length, rolarTela]
  )

  useProgressoScroll(rolagemRef, aplicar, !reduzir)

  // Redução de movimento: página "Sobre mim" aberta, parada
  useEffect(() => {
    if (!reduzir) return
    aplicar(1)
    // sem animação: trajetória toda visível, rolagem normal dentro da tela
    const c = controle.current
    c.linha?.style.setProperty('--linha', '1')
    c.itens.forEach((item) => item && (item.dataset.ativo = 'true'))
    const aoRedimensionar = () => aplicar(1)
    window.addEventListener('resize', aoRedimensionar)
    return () => window.removeEventListener('resize', aoRedimensionar)
  }, [reduzir, aplicar])

  const linhasDigitadas = useMemo(() => linhasVisiveis(tokens, n), [tokens, n])
  const linhaVazia = useMemo(() => [[]], [])

  return (
    <div
      ref={rolagemRef}
      className={`cinema${reduzir ? ' cinema--estatico' : ''}`}
      style={{ '--ponto-sobre': PONTO_SOBRE }}
    >
      {/* Destino do link "Sobre mim" do menu: a página já aberta na tela */}
      <span id="sobre-destino" className="cinema__destino" aria-hidden="true" />

      <div ref={palcoRef} className="cinema__palco">
        <p className="cinema__legenda" aria-hidden="true">
          <span>01 · Sobre mim</span>
          <span className="cinema__dica">Role devagar ↓</span>
        </p>

        <span className="cinema__luz" aria-hidden="true" />
        <div className="cinema__cena">
          <Notebook3D ref={notebookRef} tampaRef={tampaRef} telaRef={telaRef}>
            <TelaEditor linhas={linhaVazia} terminal={false} nome={perfil.nome} />
          </Notebook3D>
        </div>

        {/* A câmera "entra" na tela: daqui em diante a tela é 2D e nítida */}
        <div
          ref={telaCheiaRef}
          className={`cinema__tela-cheia${sobreAtivo ? ' cinema__tela-cheia--sobre' : ''}`}
        >
          <TelaEditor linhas={linhasDigitadas} terminal={terminal} nome={perfil.nome}>
            <TelaSobre perfil={perfil} ativo={sobreAtivo || reduzir} controle={controle} />
          </TelaEditor>
        </div>
      </div>
    </div>
  )
}
