import { useMemo, useState } from 'react'
import { projetos } from '../data/projetos.js'
import CardProjeto from '../components/projetos/CardProjeto.jsx'
import { useTitulo } from '../hooks/useTitulo.js'
import '../styles/projetos.css'

const TODAS = 'Todas'

// Compara sem diferenciar maiúsculas nem acentos ("graficos" encontra "gráficos")
function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

/**
 * Vitrine de projetos: busca (nome, descrição ou tecnologia) + filtro por
 * tecnologia, funcionando juntos. Os cards levam aos detalhes de cada projeto
 * (#/projetos/:id), onde ficam o vídeo, a galeria e as informações completas.
 * Sem busca nem filtro, os projetos com destaque aparecem em uma seção própria.
 */
export default function Projetos() {
  useTitulo('Projetos')
  const [filtro, setFiltro] = useState(TODAS)
  const [busca, setBusca] = useState('')

  const tecnologias = useMemo(() => [TODAS, ...new Set(projetos.flatMap((p) => p.tecnologias))], [])

  const termo = normalizar(busca.trim())
  const visiveis = projetos.filter((p) => {
    if (filtro !== TODAS && !p.tecnologias.includes(filtro)) return false
    if (!termo) return true
    return normalizar([p.titulo, p.descricao, ...p.tecnologias].join(' ')).includes(termo)
  })

  const refinado = filtro !== TODAS || termo !== ''
  const destaques = refinado ? [] : visiveis.filter((p) => p.destaque)
  const demais = refinado ? visiveis : visiveis.filter((p) => !p.destaque)

  function limpar() {
    setFiltro(TODAS)
    setBusca('')
  }

  return (
    <div className="projetos-pagina">
      <header className="projetos-topo">
        <p className="projetos-topo__rotulo">
          Portfólio <span aria-hidden="true">·</span> {projetos.length}{' '}
          {projetos.length === 1 ? 'projeto' : 'projetos'}
        </p>
        <h1 className="projetos-topo__titulo">Projetos</h1>
        <p className="projetos-topo__descricao">
          Uma coleção de projetos, aplicações e experimentos que representam minha evolução no
          desenvolvimento de software.
        </p>
      </header>

      <div className="projetos-ferramentas">
        <label className="busca">
          <span className="sr-only">Buscar projetos por nome ou tecnologia</span>
          <svg className="busca__icone" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            className="busca__campo"
            placeholder="Buscar por nome ou tecnologia…"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          {busca && (
            <button type="button" className="busca__limpar" onClick={() => setBusca('')}>
              <span aria-hidden="true">✕</span>
              <span className="sr-only">Limpar busca</span>
            </button>
          )}
        </label>

        <div className="filtros-vidro" role="group" aria-label="Filtrar projetos por tecnologia">
          {tecnologias.map((t) => (
            <button
              key={t}
              type="button"
              className="filtro-pilula"
              aria-pressed={filtro === t}
              onClick={() => setFiltro(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <p className="projetos-contagem" aria-live="polite">
          {visiveis.length === projetos.length
            ? `Mostrando todos os ${projetos.length} projetos`
            : `${visiveis.length} de ${projetos.length} ${projetos.length === 1 ? 'projeto' : 'projetos'}`}
          {refinado && (
            <button type="button" className="projetos-contagem__limpar" onClick={limpar}>
              Limpar filtros
            </button>
          )}
        </p>
      </div>

      {visiveis.length === 0 ? (
        <div className="projetos-vazio">
          <p className="projetos-vazio__titulo">Nenhum projeto encontrado</p>
          <p>Tente outro termo de busca ou outra tecnologia.</p>
          <button type="button" className="botao" onClick={limpar}>
            Limpar filtros
          </button>
        </div>
      ) : (
        // A chave muda com a busca e o filtro: os cards entram de novo, animados
        <div key={`${filtro}|${termo}`}>
          {destaques.length > 0 && (
            <section className="projetos-grupo" aria-labelledby="grupo-destaque">
              <h2 id="grupo-destaque" className="projetos-grupo__titulo">
                Em destaque
              </h2>
              <ul className="pgrade pgrade--destaque">
                {destaques.map((p, i) => (
                  <CardProjeto key={p.id} projeto={p} indice={i} destaque />
                ))}
              </ul>
            </section>
          )}

          {demais.length > 0 && (
            <section className="projetos-grupo" aria-labelledby="grupo-demais">
              <h2 id="grupo-demais" className={`projetos-grupo__titulo${refinado ? ' sr-only' : ''}`}>
                {destaques.length > 0 ? 'Mais projetos' : 'Projetos'}
              </h2>
              <ul className="pgrade">
                {demais.map((p, i) => (
                  <CardProjeto key={p.id} projeto={p} indice={destaques.length + i} destaque={refinado && p.destaque} />
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
