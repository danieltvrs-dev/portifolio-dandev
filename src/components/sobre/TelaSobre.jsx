import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Icone from '../home/Icones.jsx'
import TrajetoriaTela from './trajetoria/TrajetoriaTela.jsx'

/**
 * Página que abre DENTRO da tela do notebook, no fim da cena.
 * A tela funciona como uma janela: primeiro mostra o "Sobre mim" e, conforme a
 * rolagem continua, o conteúdo desce e revela a trajetória profissional.
 * O deslocamento é feito pela CinemaSobre, usando os elementos em `controle`.
 * É conteúdo real (lido por leitores de tela). Enquanto não está visível,
 * fica inerte: não recebe foco nem cliques.
 */
export default function TelaSobre({ perfil, ativo, controle }) {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) ref.current.inert = !ativo
  }, [ativo])

  // Só informações que já existem no perfil
  const fatos = [
    { icone: 'formacao', rotulo: 'Formação', valor: perfil.formacao },
    { icone: 'atuacao', rotulo: 'Objetivo', valor: perfil.objetivo },
    { icone: 'area', rotulo: 'Especialização futura', valor: perfil.especializacao },
    { icone: 'foco', rotulo: 'Foco atual', valor: perfil.focoAtual },
  ].filter((f) => f.valor)

  return (
    <div ref={ref} className="pagina">
      <div className="pagina__barra" aria-hidden="true">
        <span className="tela__botoes">
          <span />
          <span />
          <span />
        </span>
        <span className="pagina__url">localhost:5173/#/sobre</span>
      </div>

      {/* Janela da tela: o conteúdo abaixo é movido verticalmente pela rolagem */}
      <div ref={(el) => (controle.current.janela = el)} className="pagina__janela">
        <div ref={(el) => (controle.current.conteudo = el)} className="pagina__rolagem">
          <div ref={(el) => (controle.current.sobre = el)} className="pagina__conteudo">
            <div className="pagina__texto">
              <p className="pagina__rotulo">01 · Sobre mim</p>
              <h2 id="sobre-titulo" className="pagina__titulo">
                Quem é {perfil.nome}
              </h2>
              {(perfil.sobre ?? [perfil.resumo]).map((texto) => (
                <p key={texto} className="pagina__resumo">
                  {texto}
                </p>
              ))}
              {perfil.interesses?.length > 0 && (
                <div className="pagina__interesses">
                  <p className="pagina__interesses-rotulo">Minha trajetória está direcionada para</p>
                  <ul className="pagina__chips">
                    {perfil.interesses.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="pagina__acoes">
                <Link to="/" state={{ secao: 'contato' }} className="botao botao--primario botao--seta">
                  Entrar em contato
                  <Icone nome="seta" tamanho={16} />
                </Link>
                {perfil.curriculo && (
                  <a href={perfil.curriculo} target="_blank" rel="noreferrer" className="botao">
                    Ver currículo <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                )}
              </div>
            </div>

            <ul className="pagina__fatos">
              {fatos.map((f) => (
                <li key={f.rotulo} className="pagina__fato">
                  <span className="pagina__fato-icone">
                    <Icone nome={f.icone} tamanho={18} />
                  </span>
                  <span className="pagina__fato-rotulo">{f.rotulo}</span>
                  <span className="pagina__fato-valor">{f.valor}</span>
                </li>
              ))}
            </ul>
          </div>

          <TrajetoriaTela controle={controle} />
        </div>
      </div>
    </div>
  )
}
