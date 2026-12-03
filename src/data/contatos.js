import { perfil } from './perfil.js'

// Texto curto exibido para cada canal, tirado do próprio endereço
function identificacao(url) {
  try {
    const caminho = new URL(url).pathname.replace(/^\/|\/$/g, '')
    return caminho ? caminho.split('/').pop() : new URL(url).hostname.replace('www.', '')
  } catch {
    return url
  }
}

/**
 * Canais de contato configurados em perfil.js, na ordem E-mail, GitHub, LinkedIn.
 * Canal vazio não entra na lista (nada de contato inventado).
 */
export function canaisDeContato() {
  const canais = []
  if (perfil.email) {
    canais.push({
      tipo: 'E-mail',
      valor: perfil.email,
      url: `mailto:${perfil.email}`,
      externo: false,
    })
  }
  if (perfil.github) {
    canais.push({ tipo: 'GitHub', valor: identificacao(perfil.github), url: perfil.github, externo: true })
  }
  if (perfil.linkedin) {
    canais.push({ tipo: 'LinkedIn', valor: identificacao(perfil.linkedin), url: perfil.linkedin, externo: true })
  }
  return canais
}
