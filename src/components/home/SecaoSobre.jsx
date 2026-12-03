import CinemaSobre from '../sobre/CinemaSobre.jsx'
import LinhaDoTempo from '../sobre/trajetoria/LinhaDoTempo.jsx'

// Seção "Sobre mim": a apresentação acontece dentro da tela do notebook,
// no fim da cena controlada pela rolagem (ver components/sobre/), e continua
// com a trajetória profissional em linha do tempo, no mesmo cenário.
export default function SecaoSobre({ perfil }) {
  return (
    <section id="sobre" className="secao secao--faixa secao--cinema" aria-labelledby="sobre-titulo">
      <CinemaSobre perfil={perfil} />
      <LinhaDoTempo />
    </section>
  )
}
