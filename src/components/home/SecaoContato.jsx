import CabecalhoSecao from './CabecalhoSecao.jsx'
import Revelar from './Revelar.jsx'
import Icone from './Icones.jsx'

// Texto curto exibido em cada contato, tirado do próprio link
function identificacao(contato) {
  const { url } = contato
  if (url.startsWith('mailto:')) return url.replace('mailto:', '')
  try {
    const caminho = new URL(url).pathname.replace(/^\/|\/$/g, '')
    return caminho ? caminho.split('/').pop() : new URL(url).hostname.replace('www.', '')
  } catch {
    return url
  }
}

export default function SecaoContato({ contatos }) {
  return (
    <section id="contato" className="secao secao--faixa" aria-labelledby="contato-titulo">
      <Revelar>
        <CabecalhoSecao id="contato-titulo" rotulo="04 · Contato" titulo="Vamos conversar?">
          Escolha o canal que preferir.
        </CabecalhoSecao>
      </Revelar>

      <ul className="contatos">
        {contatos.map((c, i) => {
          const externo = !c.url.startsWith('mailto:')
          return (
            <Revelar as="li" key={c.rotulo} atraso={i * 80}>
              <a
                className="contato"
                href={c.url}
                {...(externo ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span className="contato__icone">
                  <Icone nome={c.rotulo} />
                </span>
                <span className="contato__textos">
                  <span className="contato__rotulo">{c.rotulo}</span>
                  <span className="contato__valor">{identificacao(c)}</span>
                </span>
                <span className="contato__seta" aria-hidden="true">
                  <Icone nome="seta" tamanho={18} />
                </span>
                {externo && <span className="sr-only"> (abre em nova aba)</span>}
              </a>
            </Revelar>
          )
        })}
      </ul>
    </section>
  )
}
