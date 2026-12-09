// Logo TAVS em vetor, na cor do texto: clara no tema escuro e escura no tema claro.
export default function LogoTavs() {
  return (
    <svg className="logo-tavs" viewBox="80 103 1382 380" fill="currentColor" aria-hidden="true" focusable="false">
      {/* T: quadradinho, barra e haste */}
      <path d="M106 103H167V166H106Z" />
      <path d="M191 103H1443V166H423Q408 171 399 180L175 483H80L313 166H191Z" />
      {/* A */}
      <path d="M279 483H372L517 290L654 483H745L558 224Q547 209 520 209H514Q491 209 480 224Z" />
      {/* V */}
      <path d="M641 209H734L876 411L1027 209H1114L919 468Q908 483 885 483H864Q841 483 830 468Z" />
      {/* S */}
      <path d="M1445 209H1208A82.5 82.5 0 0 0 1208 374H1373A25.5 25.5 0 0 1 1373 425H1126V483H1378A83 83 0 0 0 1378 317H1223A25 25 0 0 1 1223 267H1445Z" />
    </svg>
  )
}
