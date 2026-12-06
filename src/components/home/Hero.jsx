import { Link } from 'react-router-dom'
import Icone from './Icones.jsx'
import EditorCodigo from './editor/EditorCodigo.jsx'

// Primeira frase do resumo (o texto completo fica em "Sobre mim")
function primeiraFrase(texto) {
  const fim = texto.indexOf('. ')
  return fim === -1 ? texto : texto.slice(0, fim + 1)
}

export default function Hero({ perfil }) {
  const [primeiroNome, ...sobrenomes] = perfil.nome.split(' ')

  return (
    <section id="inicio" className="hero hero--com-cracha" aria-labelledby="hero-titulo">
      {/* Fundo: grade de pontos + editor de código digitando sozinho */}
      <div className="hero__fundo" aria-hidden="true" />
      <EditorCodigo className="hero__editor" />

      <div className="hero__topo">
        {perfil.disponivel && (
          <p className="disponivel">
            <span className="disponivel__ponto" aria-hidden="true" />
            {perfil.textoDisponibilidade}
          </p>
        )}

        <p className="hero__saudacao">
          <span className="hero__prompt" aria-hidden="true">&gt;</span> Olá, eu sou
          <span className="hero__apelido">@{perfil.usuario || perfil.apelido}</span>
        </p>
      </div>

      <h1 id="hero-titulo" className="hero__nome">
        <span className="hero__primeiro-nome">{primeiroNome}</span>{' '}
        <span className="hero__sobrenome">{sobrenomes.join(' ')}</span>
      </h1>

      <p className="hero__cargo">
        {/* Cada parte do título quebra inteira (nunca no meio de "Engenheiro de Software") */}
        {perfil.cargo.split(' | ').map((parte, i) => (
          <span key={parte} className="hero__cargo-parte">
            {i > 0 && (
              <span className="hero__cargo-sep" aria-hidden="true">
                |{' '}
              </span>
            )}
            {parte}
          </span>
        ))}
      </p>
      <p className="hero__resumo">{perfil.chamada || primeiraFrase(perfil.resumo)}</p>

      <div className="acoes hero__acoes">
        <Link to="/projetos" className="botao botao--primario botao--seta">
          Ver projetos
          <Icone nome="seta" tamanho={18} />
        </Link>
        <Link to="/" state={{ secao: 'contato' }} className="botao">
          Entrar em contato
        </Link>
      </div>

      <Link to="/" state={{ secao: 'sobre-cena' }} className="rolar-indicador">
        <span className="rolar-indicador__mouse" aria-hidden="true">
          <span />
        </span>
        Role para explorar
      </Link>
    </section>
  )
}
