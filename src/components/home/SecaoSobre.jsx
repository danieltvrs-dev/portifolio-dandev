import CinemaSobre from '../sobre/CinemaSobre.jsx'

// Seção "Sobre mim": toda a experiência acontece dentro da tela do notebook
// (ver components/sobre/): editor, mensagem inicial, apresentação pessoal e,
// conforme a rolagem continua, a trajetória profissional.
export default function SecaoSobre({ perfil }) {
  return (
    <section id="sobre" className="secao secao--faixa secao--cinema" aria-labelledby="sobre-titulo">
      <CinemaSobre perfil={perfil} />
    </section>
  )
}
