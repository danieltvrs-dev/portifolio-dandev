const A = 'M279 483H372L517 290L654 483H745L558 224Q547 209 520 209H514Q491 209 480 224Z'
const V = 'M641 209H734L876 411L1027 209H1114L919 468Q908 483 885 483H864Q841 483 830 468Z'

/**
 * Nome do hero desenhado com as formas da logo TAVS: o quadradinho, a barra do T
 * cobrindo a palavra e o "A" sem travessão. É um desenho fixo de "Daniel Tavares":
 * se perfil.nome mudar, troque também as letras daqui.
 * O texto real (leitores de tela e buscadores) fica no h1, em Hero.jsx.
 */
export default function NomeHero() {
  return (
    <svg className="nome-hero" viewBox="80 -92 2480 577" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="nome-hero-cor" gradientUnits="userSpaceOnUse" x1="80" y1="0" x2="2560" y2="0">
          <stop offset="0.1" className="nome-hero__cor-1" />
          <stop offset="1" className="nome-hero__cor-2" />
        </linearGradient>
      </defs>

      {/* DANIEL: traço fino */}
      <g className="nome-hero__primeiro" transform="translate(0 -92)">
        <path d="M116 10H186A50 50 0 0 1 186 110H116Z" />
        <path d="M321 110L381 10L441 110" />
        <path d="M526 110V10L631 110V10" />
        <path d="M716 10V110" />
        <path d="M906 10H801V110H906M801 60H896" />
        <path d="M991 10V110H1086" />
      </g>

      {/* TAVARES: letras cheias, como na logo */}
      <g fill="url(#nome-hero-cor)">
        <path className="nome-hero__ponto" d="M106 103H167V166H106Z" />
        <path className="nome-hero__barra" d="M191 103H2544V166H423Q408 171 399 180L175 483H80L313 166H191Z" />
        <path d={A} />
        <path d={V} />
        {/* Segundo A: mesma forma, com as coordenadas do degradê preservadas */}
        <path d="M1010 483H1103L1248 290L1385 483H1476L1289 224Q1278 209 1251 209H1245Q1222 209 1211 224Z" />
        {/* R */}
        <path
          fillRule="evenodd"
          d="M1510 209H1748A82 82 0 0 1 1772 370L1853 483H1762L1684 374H1578V483H1510ZM1578 267V316H1746A24.5 24.5 0 0 0 1746 267Z"
        />
        {/* E */}
        <path d="M2190 209H1972Q1890 209 1890 291V401Q1890 483 1972 483H2190V425H1985Q1960 425 1960 400V374H2175V317H1960V292Q1960 267 1985 267H2190Z" />
        {/* S */}
        <path d="M2544 209H2307A82.5 82.5 0 0 0 2307 374H2472A25.5 25.5 0 0 1 2472 425H2225V483H2477A83 83 0 0 0 2477 317H2322A25 25 0 0 1 2322 267H2544Z" />
      </g>
    </svg>
  )
}
