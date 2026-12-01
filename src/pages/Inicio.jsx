import { Link } from 'react-router-dom'
import { perfil } from '../data/perfil.js'
import { projetos } from '../data/projetos.js'
import { videos } from '../data/videos.js'
import { apresentacoes } from '../data/apresentacoes.js'
import { useTitulo } from '../hooks/useTitulo.js'
import HangingIDBadge from '../components/cracha/HangingIDBadge.jsx'

const secoes = [
  {
    para: '/projetos',
    icone: '⌘',
    titulo: 'Projetos',
    texto: 'Aplicações que desenvolvi, com link para testar e para o código.',
    total: projetos.length,
  },
  {
    para: '/videos',
    icone: '▶',
    titulo: 'Vídeos',
    texto: 'Demonstrações em vídeo dos meus projetos funcionando.',
    total: videos.length,
  },
  {
    para: '/apresentacoes',
    icone: '▤',
    titulo: 'Apresentações',
    texto: 'Slides em PPT de trabalhos e apresentações que fiz.',
    total: apresentacoes.length,
  },
]

export default function Inicio() {
  useTitulo('')

  return (
    <>
      <HangingIDBadge pessoa={perfil} />

      <section className="hero hero--com-cracha" aria-labelledby="hero-titulo">
        <p className="hero__saudacao">Olá, eu sou</p>
        <h1 id="hero-titulo" className="hero__nome">
          {perfil.nome} <span className="destaque">({perfil.apelido})</span>
        </h1>
        <p className="hero__cargo">{perfil.cargo}</p>
        <p className="hero__resumo">{perfil.resumo}</p>
        <div className="acoes">
          <Link to="/projetos" className="botao botao--primario">
            Ver projetos
          </Link>
          <Link to="/videos" className="botao">
            Assistir vídeos
          </Link>
        </div>
      </section>

      <section aria-labelledby="habilidades-titulo" className="bloco">
        <h2 id="habilidades-titulo">Habilidades</h2>
        <ul className="etiquetas">
          {perfil.habilidades.map((h) => (
            <li key={h} className="etiqueta">
              {h}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="secoes-titulo" className="bloco">
        <h2 id="secoes-titulo">O que você encontra aqui</h2>
        <ul className="grade grade--3">
          {secoes.map((s) => (
            <li key={s.para}>
              <Link to={s.para} className="card card--link">
                <span className="card__icone" aria-hidden="true">
                  {s.icone}
                </span>
                <h3 className="card__titulo">{s.titulo}</h3>
                <p className="texto-suave">{s.texto}</p>
                <span className="card__rodape">
                  {s.total} {s.total === 1 ? 'item' : 'itens'} <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
