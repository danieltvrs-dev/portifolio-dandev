import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import FotoPerfil from './FotoPerfil.jsx'

const EASE_ENTRADA = 'cubic-bezier(0.22, 1, 0.36, 1)'
const EASE_SAIDA = 'cubic-bezier(0.55, 0, 0.75, 0.2)'

// Transform que leva o painel de volta ao tamanho/posição do crachá (efeito de aproximação)
function transformDaOrigem(origem, painel) {
  const p = painel.getBoundingClientRect()
  const dx = origem.left + origem.width / 2 - (p.left + p.width / 2)
  const dy = origem.top + origem.height / 2 - (p.top + p.height / 2)
  const escala = Math.max(0.15, origem.width / p.width)
  return `translate(${dx}px, ${dy}px) scale(${escala})`
}

/**
 * Apresentação ampliada do crachá. O painel "sai" do crachá e cresce até o centro;
 * ao fechar, volta para o crachá. Usa a Web Animations API (sem biblioteca extra).
 */
export default function BadgeModal({ pessoa, monograma, origem, reduzir, onFechar }) {
  const fundoRef = useRef(null)
  const painelRef = useRef(null)
  const fecharRef = useRef(null)
  const fechando = useRef(false)

  // Animação de abertura
  useLayoutEffect(() => {
    const painel = painelRef.current
    const fundo = fundoRef.current
    if (reduzir) {
      painel.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 })
      fundo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 })
    } else {
      painel.animate(
        [
          { transform: transformDaOrigem(origem, painel), opacity: 0.4, borderRadius: '28px' },
          { opacity: 1, offset: 0.3 },
          { transform: 'none', opacity: 1, borderRadius: '24px' },
        ],
        { duration: 650, easing: EASE_ENTRADA }
      )
      painel
        .querySelector('.cracha-modal__foto')
        ?.animate([{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }], {
          duration: 900,
          easing: EASE_ENTRADA,
        })
      fundo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' })
    }
    fecharRef.current?.focus({ preventScroll: true })
  }, [origem, reduzir])

  const fechar = useCallback(() => {
    if (fechando.current) return
    fechando.current = true
    const painel = painelRef.current
    const duracao = reduzir ? 160 : 420
    const quadros = reduzir
      ? [{ opacity: 1 }, { opacity: 0 }]
      : [
          { transform: 'none', opacity: 1 },
          { opacity: 1, offset: 0.7 },
          { transform: transformDaOrigem(origem, painel), opacity: 0 },
        ]
    fundoRef.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: duracao, fill: 'forwards' })
    painel
      .animate(quadros, { duration: duracao, easing: EASE_SAIDA, fill: 'forwards' })
      .finished.then(onFechar, onFechar)
  }, [origem, reduzir, onFechar])

  // Esc fecha, Tab fica preso dentro do modal, rolagem da página travada
  useEffect(() => {
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function aoTeclar(e) {
      if (e.key === 'Escape') {
        e.preventDefault()
        fechar()
      } else if (e.key === 'Tab') {
        const focaveis = painelRef.current.querySelectorAll('a[href], button:not([disabled])')
        const primeiro = focaveis[0]
        const ultimo = focaveis[focaveis.length - 1]
        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault()
          ultimo.focus()
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault()
          primeiro.focus()
        }
      }
    }
    document.addEventListener('keydown', aoTeclar)
    return () => {
      document.body.style.overflow = overflowAnterior
      document.removeEventListener('keydown', aoTeclar)
    }
  }, [fechar])

  return createPortal(
    <div className="cracha-modal" role="dialog" aria-modal="true" aria-labelledby="cracha-modal-nome">
      <div ref={fundoRef} className="cracha-modal__fundo" onClick={fechar} />

      <div ref={painelRef} className="cracha-modal__painel">
        <button
          ref={fecharRef}
          type="button"
          className="cracha-modal__fechar"
          onClick={fechar}
          aria-label="Fechar apresentação"
        >
          <span aria-hidden="true">✕</span>
        </button>

        <FotoPerfil
          className="cracha-modal__foto"
          foto={pessoa.foto}
          nome={pessoa.nome}
          monograma={monograma}
          enquadramento={pessoa.fotoEnquadramento}
        />

        <div className="cracha-modal__info">
          <p className="cracha-modal__credencial">
            <span className="cracha__monograma">{monograma}</span>
            Credencial profissional
          </p>
          <h2 id="cracha-modal-nome" className="cracha-modal__nome">
            {pessoa.nome}
          </h2>
          <p className="cracha-modal__cargo">{pessoa.profissao}</p>
          <p className="cracha-modal__area">{pessoa.area}</p>
          <p className="cracha-modal__resumo">{pessoa.resumo}</p>

          <div className="cracha-modal__acoes">
            {pessoa.github && (
              <a className="cracha-modal__botao" href={pessoa.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}
            {pessoa.linkedin && (
              <a className="cracha-modal__botao" href={pessoa.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}
            {pessoa.curriculo ? (
              <a
                className="cracha-modal__botao cracha-modal__botao--destaque"
                href={pessoa.curriculo}
                target="_blank"
                rel="noreferrer"
              >
                Ver currículo <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : (
              <button type="button" className="cracha-modal__botao" disabled>
                Currículo em breve
              </button>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
