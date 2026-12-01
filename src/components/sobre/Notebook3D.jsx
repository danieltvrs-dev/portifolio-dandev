import { forwardRef } from 'react'

/**
 * Notebook montado em CSS 3D: base (caixa com 6 faces, teclado e touchpad)
 * e tampa (tela + costas) presa numa dobradiça na borda de trás.
 * Só a estrutura visual: as transformações vêm de fora (refs).
 *   ref        -> o notebook inteiro (posição/rotação/escala da "câmera")
 *   tampaRef   -> rotação da tampa na dobradiça
 *   telaRef    -> a face da tela (usada para medir largura/altura)
 */
const Notebook3D = forwardRef(function Notebook3D({ tampaRef, telaRef, children }, ref) {
  return (
    <div ref={ref} className="nb" aria-hidden="true">
      <span className="nb__sombra" />

      {/* Base */}
      <div className="nb__face nb__base-topo">
        <span className="nb__teclado" />
        <span className="nb__touchpad" />
      </div>
      <div className="nb__face nb__base-fundo" />
      <div className="nb__face nb__base-frente">
        <span className="nb__entalhe" />
      </div>
      <div className="nb__face nb__base-tras" />
      <div className="nb__face nb__base-lado nb__base-lado--esq" />
      <div className="nb__face nb__base-lado nb__base-lado--dir" />

      {/* Tampa na dobradiça */}
      <div className="nb__dobradica">
        <div ref={tampaRef} className="nb__tampa">
          <div ref={telaRef} className="nb__face nb__tela">
            {children}
            <span className="nb__apagada" />
            <span className="nb__reflexo" />
          </div>
          <div className="nb__face nb__costas">
            <span className="nb__logo">&lt;/&gt;</span>
          </div>
        </div>
      </div>
    </div>
  )
})

export default Notebook3D
