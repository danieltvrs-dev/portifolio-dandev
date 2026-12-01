import { perfil } from '../data/perfil.js'

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="container rodape__interno">
        <p>
          © {new Date().getFullYear()} {perfil.nome} · Feito com React
        </p>
        <ul className="rodape__links">
          {perfil.contatos.map((c) => (
            <li key={c.rotulo}>
              <a href={c.url} target="_blank" rel="noreferrer">
                {c.rotulo}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
