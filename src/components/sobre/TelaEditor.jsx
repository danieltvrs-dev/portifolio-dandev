// Conteúdo da tela do notebook: editor com o arquivo sobre-mim.js e o terminal.
// Usado em dois lugares com o MESMO layout (medidas em cqw, relativas à largura):
// dentro do notebook 3D e na versão 2D nítida que assume quando a câmera entra na tela.
// children: uma camada extra por cima do editor (a página "Sobre mim").
export default function TelaEditor({ linhas, terminal, nome, children }) {
  return (
    <div className="tela">
      <span className="tela__camera" />
      <div className="tela__display">
        <div className="tela__editor" aria-hidden="true">
          <div className="tela__barra">
            <span className="tela__botoes">
              <span />
              <span />
              <span />
            </span>
            <span className="tela__arquivo">sobre-mim.js — portfolio</span>
          </div>

          <div className="tela__codigo">
            {linhas.map((linha, i) => (
              <div key={i} className="tela__linha">
                <span className="tela__num">{i + 1}</span>
                <span className="tela__conteudo">
                  {linha.map((tok, j) => (
                    <span key={j} className={`s-${tok.t}`}>
                      {tok.v}
                    </span>
                  ))}
                  {i === linhas.length - 1 && !terminal && <span className="tela__cursor" />}
                  {'​'}
                </span>
              </div>
            ))}
          </div>

          <div className={`tela__terminal${terminal ? ' tela__terminal--visivel' : ''}`}>
            <span className="tela__prompt">$ node sobre-mim.js</span>
            <span className="tela__saida">Hello, World!</span>
            <span className="tela__saida">Eu sou {nome}.</span>
            <span className="tela__saida">Olá, descubra mais sobre mim!</span>
          </div>
        </div>

        {children}
      </div>
    </div>
  )
}
