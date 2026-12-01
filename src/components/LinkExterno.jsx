// Link que abre em nova aba e avisa o leitor de tela disso.
export default function LinkExterno({ href, children, className = 'botao', ...resto }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} {...resto}>
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}
