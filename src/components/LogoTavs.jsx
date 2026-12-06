// Logo TAVS. O desenho é uma máscara (src/assets/logo-tavs.png), então a cor
// acompanha o texto: clara no tema escuro e escura no tema claro.
export default function LogoTavs({ className = '' }) {
  return <span className={`logo-tavs ${className}`} aria-hidden="true" />
}
