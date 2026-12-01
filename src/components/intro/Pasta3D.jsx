// Pasta 3D puramente visual. As animações ficam em intro.css,
// controladas pelo atributo data-fase do componente Intro.
export default function Pasta3D({ titulo, rotulos, assinatura, ano }) {
  return (
    <div className="pasta" aria-hidden="true">
      {/* Parede de trás, com a aba */}
      <div className="pasta__aba">
        <span className="pasta__aba-icone">▲</span>
      </div>
      <div className="pasta__fundo" />

      {/* Folhas dentro da pasta */}
      <div className="pasta__folha pasta__folha--tras" />
      <div className="pasta__folha pasta__folha--frente">
        <span className="pasta__folha-marca">&lt;/&gt;</span>
        <span className="pasta__folha-linhas" />
      </div>

      {/* Capa da frente (abre em 3D) */}
      <div className="pasta__frente">
        <span className="pasta__brilho" />
        <span className="pasta__reflexo" />
        <span className="pasta__canto">↘</span>
        <p className="pasta__rotulos">{rotulos.join('  |  ')}</p>
        <p className="pasta__titulo">{titulo}</p>
        <div className="pasta__rodape">
          <span>{assinatura}</span>
          <span>{ano}</span>
        </div>
      </div>
    </div>
  )
}
