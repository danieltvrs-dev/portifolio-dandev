import { projetos } from './projetos.js'
import { videos } from './videos.js'
import { apresentacoes } from './apresentacoes.js'

// Junta os vídeos dos projetos com os vídeos avulsos (cada vídeo é cadastrado uma vez só).
export function listarVideos() {
  const dosProjetos = projetos
    .filter((p) => p.video)
    .map((p) => ({
      id: `projeto-${p.id}`,
      titulo: p.titulo,
      descricao: p.descricao,
      youtubeId: p.video,
      projetoId: p.id,
    }))
  return [...dosProjetos, ...videos]
}

// Junta as apresentações dos projetos com as avulsas.
export function listarApresentacoes() {
  const dosProjetos = projetos
    .filter((p) => p.apresentacao)
    .map((p) => ({
      id: `projeto-${p.id}`,
      titulo: p.titulo,
      descricao: p.descricao,
      data: '',
      arquivo: p.apresentacao,
      visualizar: '',
      projetoId: p.id,
    }))
  return [...dosProjetos, ...apresentacoes]
}
