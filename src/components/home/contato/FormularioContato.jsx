import { useRef, useState } from 'react'
import Icone from '../Icones.jsx'

const VAZIO = { nome: '', email: '', assunto: '', mensagem: '' }
const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validar(campos) {
  const erros = {}
  if (campos.nome.trim().length < 2) erros.nome = 'Informe seu nome.'
  if (!campos.email.trim()) erros.email = 'Informe seu e-mail.'
  else if (!EMAIL_VALIDO.test(campos.email.trim())) erros.email = 'Digite um e-mail válido, como nome@exemplo.com.'
  if (!campos.assunto.trim()) erros.assunto = 'Informe o assunto.'
  if (campos.mensagem.trim().length < 10) erros.mensagem = 'Escreva uma mensagem com pelo menos 10 caracteres.'
  return erros
}

/**
 * Formulário de contato SEM backend: não há serviço de envio no projeto, então
 * ele valida os campos e abre o aplicativo de e-mail do visitante já preenchido
 * (mailto:), com o destino cadastrado em perfil.js. Não finge que enviou.
 * Sem e-mail de destino configurado, fica desativado com um aviso.
 */
export default function FormularioContato({ destino }) {
  const [campos, setCampos] = useState(VAZIO)
  const [erros, setErros] = useState({})
  const [tocados, setTocados] = useState({})
  const [estado, setEstado] = useState('inicial') // inicial | abrindo | aberto
  const formRef = useRef(null)
  const disponivel = Boolean(destino)

  function atualizar(e) {
    const { name, value } = e.target
    const novos = { ...campos, [name]: value }
    setCampos(novos)
    if (tocados[name]) setErros(validar(novos))
    if (estado === 'aberto') setEstado('inicial')
  }

  function aoSair(e) {
    const { name } = e.target
    setTocados((t) => ({ ...t, [name]: true }))
    setErros(validar(campos))
  }

  function enviar(e) {
    e.preventDefault()
    const encontrados = validar(campos)
    setErros(encontrados)
    setTocados({ nome: true, email: true, assunto: true, mensagem: true })
    if (Object.keys(encontrados).length) {
      // leva o foco ao primeiro campo com erro
      const primeiro = Object.keys(VAZIO).find((k) => encontrados[k])
      formRef.current?.elements[primeiro]?.focus()
      return
    }

    setEstado('abrindo')
    const corpo = `${campos.mensagem.trim()}\n\n— ${campos.nome.trim()} (${campos.email.trim()})`
    const url = `mailto:${destino}?subject=${encodeURIComponent(campos.assunto.trim())}&body=${encodeURIComponent(corpo)}`
    // pequena pausa para o visitante ver o retorno antes de o app de e-mail abrir
    setTimeout(() => {
      window.location.href = url
      setEstado('aberto')
    }, 450)
  }

  const erroDe = (campo) => (tocados[campo] ? erros[campo] : undefined)

  function Campo({ nome, rotulo, tipo = 'text', area = false, autoComplete }) {
    const erro = erroDe(nome)
    const props = {
      id: `contato-${nome}`,
      name: nome,
      value: campos[nome],
      onChange: atualizar,
      onBlur: aoSair,
      required: true,
      'aria-invalid': erro ? true : undefined,
      'aria-describedby': erro ? `contato-${nome}-erro` : undefined,
      autoComplete,
      className: 'campo__entrada',
    }
    return (
      <div className={`campo${erro ? ' campo--erro' : ''}${area ? ' campo--largo' : ''}`}>
        <label htmlFor={`contato-${nome}`} className="campo__rotulo">
          {rotulo}
        </label>
        {area ? <textarea rows={5} {...props} /> : <input type={tipo} {...props} />}
        {erro && (
          <p id={`contato-${nome}-erro`} className="campo__erro">
            {erro}
          </p>
        )}
      </div>
    )
  }

  return (
    <form ref={formRef} className="formulario" onSubmit={enviar} noValidate aria-labelledby="formulario-titulo">
      <h3 id="formulario-titulo" className="formulario__titulo">
        Envie uma mensagem
      </h3>

      {!disponivel && (
        <p className="formulario__aviso" role="note">
          O envio pelo formulário ainda não está disponível. Use os canais de contato desta seção para
          falar comigo.
        </p>
      )}

      <fieldset className="formulario__campos" disabled={!disponivel}>
        <legend className="sr-only">Seus dados e mensagem</legend>
        {Campo({ nome: 'nome', rotulo: 'Nome', autoComplete: 'name' })}
        {Campo({ nome: 'email', rotulo: 'E-mail', tipo: 'email', autoComplete: 'email' })}
        {Campo({ nome: 'assunto', rotulo: 'Assunto' })}
        {Campo({ nome: 'mensagem', rotulo: 'Mensagem', area: true })}

        <div className="formulario__rodape">
          <button type="submit" className="botao botao--primario botao--seta" disabled={estado === 'abrindo'}>
            {estado === 'abrindo' ? (
              <>
                <span className="formulario__carregando" aria-hidden="true" />
                Abrindo seu e-mail…
              </>
            ) : (
              <>
                Enviar mensagem
                <Icone nome="seta" tamanho={18} />
              </>
            )}
          </button>
          <p className="formulario__nota">A mensagem é enviada pelo seu aplicativo de e-mail.</p>
        </div>
      </fieldset>

      <div className="formulario__status" role="status" aria-live="polite">
        {estado === 'aberto' && (
          <p className="formulario__retorno">
            Seu aplicativo de e-mail foi aberto com a mensagem preenchida. É só conferir e enviar por lá.
            Se nada abriu, escreva direto para <a href={`mailto:${destino}`}>{destino}</a>.
          </p>
        )}
      </div>
    </form>
  )
}
