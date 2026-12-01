// Coloque os arquivos .pptx/.pdf na pasta public/apresentacoes/
// e informe o caminho em "arquivo".
// "visualizar" é opcional: link de visualização online (ex.: Google Slides
// "Publicar na Web" ou OneDrive "Incorporar"). Se vazio, o botão não aparece.
export const apresentacoes = [
  {
    id: 'pas-front-end',
    titulo: 'PAS – Programação Web Front-End',
    descricao: 'Proposta da atividade de portfólio em React da disciplina.',
    data: '2026-12',
    arquivo: 'apresentacoes/pas-front-end.pptx',
    visualizar: '',
  },
  {
    id: 'ihc-principios',
    titulo: 'Princípios de IHC aplicados ao portfólio',
    descricao: 'Heurísticas de Nielsen e como foram usadas no layout deste site.',
    data: '2026-11',
    arquivo: '' // adicione o arquivo quando tiver,
    visualizar: '',
  },
]
