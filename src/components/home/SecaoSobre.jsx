import { Link } from 'react-router-dom'
import CabecalhoSecao from './CabecalhoSecao.jsx'
import Revelar from './Revelar.jsx'
import Icone from './Icones.jsx'
import CinemaSobre from '../sobre/CinemaSobre.jsx'

export default function SecaoSobre({ perfil }) {
  // Só informações que já existem no perfil
  const fatos = [
    { icone: 'formacao', rotulo: 'Formação', valor: perfil.formacao },
    { icone: 'atuacao', rotulo: 'Atuação', valor: perfil.profissao },
    { icone: 'area', rotulo: 'Área', valor: perfil.area },
    { icone: 'foco', rotulo: 'Foco atual', valor: perfil.cargo },
  ].filter((f) => f.valor)

  return (
    <section id="sobre" className="secao secao--faixa secao--cinema" aria-labelledby="sobre-titulo">
      {/* Abertura cinematográfica: notebook, editor e "Hello, World!" */}
      <CinemaSobre perfil={perfil} />

      <div className="sobre">
        <Revelar className="sobre__texto">
          <CabecalhoSecao id="sobre-titulo" rotulo="01 · Sobre mim" titulo={`Quem é ${perfil.nome}`} />
          <p className="sobre__resumo">{perfil.resumo}</p>
          <div className="acoes">
            <Link to="/" state={{ secao: 'contato' }} className="botao botao--primario botao--seta">
              Entrar em contato
              <Icone nome="seta" tamanho={18} />
            </Link>
            {perfil.curriculo && (
              <a href={perfil.curriculo} target="_blank" rel="noreferrer" className="botao">
                Ver currículo <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}
          </div>
        </Revelar>

        <ul className="sobre__fatos">
          {fatos.map((f, i) => (
            <Revelar as="li" key={f.rotulo} atraso={i * 80} className="fato">
              <span className="fato__icone">
                <Icone nome={f.icone} />
              </span>
              <span className="fato__rotulo">{f.rotulo}</span>
              <span className="fato__valor">{f.valor}</span>
            </Revelar>
          ))}
        </ul>
      </div>
    </section>
  )
}
