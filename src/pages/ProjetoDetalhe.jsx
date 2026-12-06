import { Link, useParams } from 'react-router-dom'
import { projetos } from '../data/projetos.js'
import { useTitulo } from '../hooks/useTitulo.js'
import VideoYoutube from '../components/VideoYoutube.jsx'
import GaleriaProjeto from '../components/GaleriaProjeto.jsx'
import TecnologiaTag from '../components/TecnologiaTag.jsx'
import LinkExterno from '../components/LinkExterno.jsx'
import Icone from '../components/home/Icones.jsx'
import NaoEncontrada from './NaoEncontrada.jsx'
import '../styles/projeto.css'

function extensao(caminho) {
  return caminho.split('.').pop().toUpperCase()
}

// Página de um projeto: galeria de fotos, vídeo (se houver), objetivo, funcionalidades,
// descrição completa, tecnologias e links da aplicação e do código.
export default function ProjetoDetalhe() {
  const { id } = useParams()
  const indice = projetos.findIndex((p) => p.id === id)
  const projeto = projetos[indice]
  useTitulo(projeto?.titulo ?? 'Projeto não encontrado')

  if (!projeto) return <NaoEncontrada />

  const anterior = projetos[(indice - 1 + projetos.length) % projetos.length]
  const proximo = projetos[(indice + 1) % projetos.length]
  const paragrafos = (projeto.detalhes ?? '').split(/\n\s*\n/).filter(Boolean)
  const numero = `${String(indice + 1).padStart(2, '0')} / ${String(projetos.length).padStart(2, '0')}`

  return (
    <article className="projeto" aria-labelledby="projeto-titulo">
      <div className="projeto__barra">
        <Link to="/projetos" className="projeto__voltar-topo">
          <span aria-hidden="true">←</span> Voltar para projetos
        </Link>
        <nav className="projeto__trilha" aria-label="Você está em">
          <Link to="/projetos">Projetos</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{projeto.titulo}</span>
        </nav>
      </div>

      <header className="projeto__topo">
        <p className="projeto__numero">Projeto {numero}</p>
        <h1 id="projeto-titulo" className="projeto__titulo">
          {projeto.titulo}
        </h1>
        <p className="projeto__resumo">{projeto.descricao}</p>

        <ul className="projeto__tecs" aria-label="Tecnologias">
          {projeto.tecnologias.map((t) => (
            <TecnologiaTag key={t} nome={t} grande />
          ))}
        </ul>

        <div className="acoes projeto__acoes">
          {projeto.demo && (
            <LinkExterno href={projeto.demo} className="botao botao--primario">
              Ver aplicação
            </LinkExterno>
          )}
          {projeto.codigo && <LinkExterno href={projeto.codigo}>Código no GitHub</LinkExterno>}
          {projeto.apresentacao && (
            <a href={projeto.apresentacao} download className="botao">
              Baixar apresentação ({extensao(projeto.apresentacao)})
              <span aria-hidden="true"> ↓</span>
            </a>
          )}
        </div>
      </header>

      <GaleriaProjeto fotos={projeto.galeria} titulo={projeto.titulo} />

      {/* Seção de vídeo em todo projeto; sem vídeo cadastrado, mostra o aviso "em breve" */}
      <section className="projeto__video" aria-labelledby="projeto-video-titulo">
        <h2 id="projeto-video-titulo" className="projeto__subtitulo">
          Vídeo de demonstração
        </h2>
        {projeto.video ? (
          <VideoYoutube youtubeId={projeto.video} titulo={projeto.titulo} className="projeto__player" />
        ) : (
          <div className="projeto__sem-video">
            <span className="projeto__sem-video-icone" aria-hidden="true">
              ▶
            </span>
            <p>
              <strong>Vídeo em breve</strong>
            </p>
            <p>A demonstração em vídeo de {projeto.titulo} está sendo preparada.</p>
          </div>
        )}
      </section>

      {(projeto.objetivo || projeto.funcionalidades?.length > 0) && (
        <div className="projeto__blocos">
          {projeto.objetivo && (
            <section className="projeto__bloco" aria-labelledby="projeto-objetivo-titulo">
              <h2 id="projeto-objetivo-titulo" className="projeto__subtitulo">
                Objetivo
              </h2>
              <p className="projeto__objetivo">{projeto.objetivo}</p>
            </section>
          )}
          {projeto.funcionalidades?.length > 0 && (
            <section className="projeto__bloco" aria-labelledby="projeto-func-titulo">
              <h2 id="projeto-func-titulo" className="projeto__subtitulo">
                Funcionalidades
              </h2>
              <ul className="projeto__funcionalidades">
                {projeto.funcionalidades.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {paragrafos.length > 0 && (
        <section className="projeto__sobre" aria-labelledby="projeto-sobre-titulo">
          <h2 id="projeto-sobre-titulo" className="projeto__subtitulo">
            Sobre o projeto
          </h2>
          {paragrafos.map((texto, i) => (
            <p key={i}>{texto}</p>
          ))}
        </section>
      )}

      {projetos.length > 1 && (
        <nav className="projeto__navegacao" aria-label="Outros projetos">
          <Link to={`/projetos/${anterior.id}`} className="projeto__vizinho">
            <span className="projeto__vizinho-rotulo">
              <span aria-hidden="true">←</span> Projeto anterior
            </span>
            <span className="projeto__vizinho-titulo">{anterior.titulo}</span>
          </Link>
          <Link to={`/projetos/${proximo.id}`} className="projeto__vizinho projeto__vizinho--proximo">
            <span className="projeto__vizinho-rotulo">
              Próximo projeto <span aria-hidden="true">→</span>
            </span>
            <span className="projeto__vizinho-titulo">{proximo.titulo}</span>
          </Link>
        </nav>
      )}

      <p className="projeto__voltar">
        <Link to="/projetos" className="botao">
          <span className="projeto__voltar-seta" aria-hidden="true">
            <Icone nome="seta" tamanho={16} />
          </span>
          Voltar para todos os projetos
        </Link>
      </p>
    </article>
  )
}
