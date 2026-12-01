import { Link } from 'react-router-dom'
import Icone from './Icones.jsx'

// Primeira frase do resumo (o texto completo fica em "Sobre mim")
function primeiraFrase(texto) {
  const fim = texto.indexOf('. ')
  return fim === -1 ? texto : texto.slice(0, fim + 1)
}

export default function Hero({ perfil }) {
  const [primeiroNome, ...sobrenomes] = perfil.nome.split(' ')

  return (
    <section id="inicio" className="hero hero--com-cracha" aria-labelledby="hero-titulo">
      {/* Elementos gráficos discretos */}
      <div className="hero__fundo" aria-hidden="true">
        <span className="hero__glifo hero__glifo--1">&lt;/&gt;</span>
        <span className="hero__glifo hero__glifo--2">{'{ }'}</span>
        <span className="hero__glifo hero__glifo--3">=&gt;</span>
      </div>

      {perfil.disponivel && (
        <p className="disponivel">
          <span className="disponivel__ponto" aria-hidden="true" />
          {perfil.textoDisponibilidade}
        </p>
      )}

      <p className="hero__saudacao">
        <span className="hero__prompt" aria-hidden="true">&gt;</span> Olá, eu sou
        <span className="hero__apelido">@{perfil.apelido}</span>
      </p>

      <h1 id="hero-titulo" className="hero__nome">
        {primeiroNome} <span className="hero__sobrenome">{sobrenomes.join(' ')}</span>
      </h1>

      <p className="hero__cargo">{perfil.cargo}</p>
      <p className="hero__resumo">{primeiraFrase(perfil.resumo)}</p>

      <div className="acoes hero__acoes">
        <Link to="/projetos" className="botao botao--primario botao--seta">
          Ver projetos
          <Icone nome="seta" tamanho={18} />
        </Link>
        <Link to="/videos" className="botao">
          Assistir vídeos
        </Link>
      </div>

      <Link to="/" state={{ secao: 'sobre' }} className="rolar-indicador">
        <span className="rolar-indicador__mouse" aria-hidden="true">
          <span />
        </span>
        Role para explorar
      </Link>
    </section>
  )
}
