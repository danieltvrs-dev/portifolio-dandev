import { Link } from 'react-router-dom'
import { perfil } from '../data/perfil.js'
import Icone from './home/Icones.jsx'

// Rodapé minimalista: nome, área, links reais (só os configurados) e ano automático.
export default function Rodape() {
  const ano = new Date().getFullYear()
  const links = [
    perfil.github && { rotulo: 'GitHub', url: perfil.github },
    perfil.linkedin && { rotulo: 'LinkedIn', url: perfil.linkedin },
  ].filter(Boolean)

  return (
    <footer className="rodape">
      <div className="container rodape__interno">
        <div className="rodape__marca">
          <Link to="/" state={{ secao: 'inicio' }} className="rodape__nome">
            <span className="logo__marca" aria-hidden="true">
              &lt;/&gt;
            </span>
            {perfil.nome}
          </Link>
          <p className="rodape__area">{perfil.cargo.replace(' | ', ' · ')}</p>
        </div>

        {links.length > 0 && (
          <ul className="rodape__links" aria-label="Redes">
            {links.map((l) => (
              <li key={l.rotulo}>
                <a href={l.url} target="_blank" rel="noreferrer" className="rodape__rede">
                  <Icone nome={l.rotulo} tamanho={18} />
                  {l.rotulo}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="container rodape__base">
        <p>
          © {ano} {perfil.nome}
        </p>
        <p className="rodape__assinatura">Desenvolvido em React.</p>
      </div>
    </footer>
  )
}
