// Logo oficial de uma instituição sobre uma placa clara (legível nos dois temas,
// preservando as cores originais). Sem arquivo, a placa mostra o nome em texto:
// nunca um logotipo inventado.
export default function LogoInstituicao({ nome, arquivo, pequeno = false }) {
  return (
    <span className={`placa${pequeno ? ' placa--pequena' : ''}${arquivo ? '' : ' placa--texto'}`}>
      {arquivo ? <img src={arquivo} alt={`Logotipo: ${nome}`} loading="lazy" decoding="async" /> : nome}
    </span>
  )
}
