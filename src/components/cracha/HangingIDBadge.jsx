import { useRef, useState } from 'react'
import FotoPerfil from './FotoPerfil.jsx'
import BadgeModal from './BadgeModal.jsx'
import { usePenduloFisico } from '../../hooks/usePenduloFisico.js'
import { useInclinacao3D } from '../../hooks/useInclinacao3D.js'
import { usePrefereMenosMovimento } from '../../hooks/usePrefereMenosMovimento.js'
import { useFaseIntro } from '../../contexts/IntroContext.js'
import './cracha.css'

function monogramaDe(nome) {
  return nome
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

/**
 * Crachá profissional pendurado no topo da tela.
 * Estrutura visual aqui; física em usePenduloFisico, inclinação em useInclinacao3D.
 *
 * pessoa: { nome, profissao, area, resumo, foto, github, linkedin, curriculo }
 */
export default function HangingIDBadge({ pessoa }) {
  const faseIntro = useFaseIntro()
  const ativo = faseIntro !== 'ativa' // espera a intro sair para "descer"
  const reduzir = usePrefereMenosMovimento()

  const penduloRef = useRef(null)
  const portaRef = useRef(null)
  const botaoRef = useRef(null)
  const [origem, setOrigem] = useState(null) // retângulo do crachá ao abrir

  const { empurrar } = usePenduloFisico(penduloRef, { ativo, reduzir })
  const { aoMover, aoSair } = useInclinacao3D(portaRef, { reduzir })

  const monograma = monogramaDe(pessoa.nome)
  const ano = new Date().getFullYear()

  function abrir() {
    aoSair()
    setOrigem(portaRef.current.getBoundingClientRect())
  }

  function fechar() {
    setOrigem(null)
    botaoRef.current?.focus({ preventScroll: true })
    empurrar(0.2) // ao "voltar" para o cordão, balança um pouco
  }

  return (
    <>
      <div className={`cracha-suporte${ativo ? ' cracha-suporte--ativo' : ''}`}>
        <div ref={penduloRef} className={`cracha${origem ? ' cracha--aberto' : ''}`}>
          {/* Cordão em V, argola e presilha metálica */}
          <div className="cracha__cordao" aria-hidden="true">
            <span className="cracha__fita cracha__fita--esq" />
            <span className="cracha__fita cracha__fita--dir" />
          </div>
          <span className="cracha__argola" aria-hidden="true" />

          <div className="cracha__dobradica">
            <span className="cracha__presilha" aria-hidden="true">
              <span className="cracha__rebite" />
            </span>

            <button
              ref={botaoRef}
              type="button"
              className="cracha__botao"
              onClick={abrir}
              onPointerMove={aoMover}
              onPointerLeave={aoSair}
              aria-haspopup="dialog"
              aria-label={`Crachá de ${pessoa.nome}. Abrir apresentação pessoal`}
            >
              <span className="cracha__luz" aria-hidden="true" />

              <span ref={portaRef} className="cracha__porta" aria-hidden="true">
                <span className="cracha__fenda" />

                <span className="cracha__cartao">
                  <span className="cracha__topo">
                    <span className="cracha__monograma">{monograma}</span>
                    <span className="cracha__rotulo">ID · DEV</span>
                    <span className="cracha__chip" />
                  </span>

                  <FotoPerfil
                    className="cracha__foto"
                    foto={pessoa.foto}
                    nome={pessoa.nome}
                    monograma={monograma}
                    enquadramento={pessoa.fotoEnquadramento}
                  />

                  <span className="cracha__nome">{pessoa.nome}</span>
                  <span className="cracha__cargo">{pessoa.profissao}</span>
                  <span className="cracha__area">{pessoa.area}</span>

                  <span className="cracha__base">
                    <span className="cracha__codigo" />
                    <span className="cracha__id">
                      {monograma}-{ano}
                    </span>
                  </span>
                </span>

                <span className="cracha__reflexo" />
              </span>

              <span className="cracha__dica" aria-hidden="true">
                Ver apresentação
              </span>
            </button>
          </div>
        </div>
      </div>

      {origem && (
        <BadgeModal
          pessoa={pessoa}
          monograma={monograma}
          origem={origem}
          reduzir={reduzir}
          onFechar={fechar}
        />
      )}
    </>
  )
}
