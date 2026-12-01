import { Link } from 'react-router-dom'
import { useTitulo } from '../hooks/useTitulo.js'

export default function NaoEncontrada() {
  useTitulo('Página não encontrada')
  return (
    <section className="vazio">
      <h1>Página não encontrada</h1>
      <p>O endereço que você acessou não existe.</p>
      <Link to="/" className="botao botao--primario">
        Voltar ao início
      </Link>
    </section>
  )
}
