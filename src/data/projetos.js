// Cada projeto vira um card na página "Projetos" e uma página própria
// em #/projetos/<id>. Campos:
// - id: endereço da página (sem espaços nem acentos)
// - descricao: texto curto do card
// - detalhes: texto da página do projeto (parágrafos separados por linha em branco)
// - tecnologias: nomes iguais aos do painel de Habilidades mostram o logo oficial
// - demo / codigo: links da aplicação publicada e do repositório ('' se não houver)
// - video: código do YouTube (o que vem depois de "watch?v=") — aparece na página
//   do projeto e também na página "Vídeos"
// - apresentacao: arquivo em public/apresentacoes/ — aparece na página do projeto
//   e também na página "Apresentações"
// - imagem: screenshot REAL da aplicação em public/projetos/ (ex.: 'projetos/meu-app.webp',
//   de preferência 16:10). Sem imagem, o card mostra uma capa neutra com o nome.
// - destaque: true para aparecer na vitrine da página inicial (até 3)
export const projetos = [
  {
    id: 'portfolio',
    titulo: 'Portfólio Pessoal',
    descricao:
      'Site pessoal que reúne meus projetos, vídeos e apresentações, feito em React com rotas, tema claro/escuro, layout responsivo e cuidado com acessibilidade.',
    detalhes: `Portfólio desenvolvido em React para a PAS de Programação WEB Front-End, reunindo meus projetos, vídeos e apresentações.

A experiência começa com uma tela de entrada em que uma pasta 3D se abre, passa por um crachá interativo com física de pêndulo e por uma cena em CSS 3D controlada pela rolagem, em que um notebook se abre e apresenta a seção "Sobre mim".

O site tem tema claro e escuro, layout responsivo e recursos de acessibilidade, como navegação por teclado e respeito à preferência de redução de movimento.`,
    tecnologias: ['React', 'JavaScript', 'CSS3', 'Vite'],
    demo: '',
    codigo: 'https://github.com/danieltvrs-dev/portifolio-dandev',
    video: '', // coloque aqui o vídeo da Ação 3 quando gravar
    apresentacao: '',
    imagem: 'projetos/portfolio.webp', // screenshot real da página inicial
    destaque: true,
  },

  // ---- EXEMPLOS: substitua pelos seus projetos reais ----
  {
    id: 'lista-tarefas',
    titulo: 'Lista de Tarefas',
    descricao: 'Aplicação para cadastrar, concluir e filtrar tarefas, com dados salvos no navegador.',
    detalhes: `[Exemplo] Conte aqui o objetivo do projeto e o problema que ele resolve.

Descreva as principais funcionalidades, os desafios que você enfrentou e o que aprendeu.`,
    tecnologias: ['React', 'JavaScript', 'LocalStorage'],
    demo: 'https://example.com/',
    codigo: 'https://github.com/',
    video: 'GBfnNzMdPQk', // exemplo: vídeo do material de apoio da disciplina
    apresentacao: '',
    imagem: '',
    destaque: false,
  },
  {
    id: 'landing-page',
    titulo: 'Landing Page Responsiva',
    descricao: 'Página de apresentação de produto construída com HTML e CSS puros, mobile first.',
    detalhes: `[Exemplo] Conte aqui o objetivo do projeto e o problema que ele resolve.

Descreva as principais funcionalidades, os desafios que você enfrentou e o que aprendeu.`,
    tecnologias: ['HTML5', 'CSS3'],
    demo: 'https://example.com/',
    codigo: 'https://github.com/',
    video: '',
    apresentacao: '',
    imagem: '',
    destaque: false,
  },
  {
    id: 'consulta-cep',
    titulo: 'Consulta de CEP',
    descricao: 'Busca de endereço a partir do CEP consumindo a API pública ViaCEP.',
    detalhes: `[Exemplo] Conte aqui o objetivo do projeto e o problema que ele resolve.

Descreva as principais funcionalidades, os desafios que você enfrentou e o que aprendeu.`,
    tecnologias: ['JavaScript', 'API REST', 'HTML5'],
    demo: 'https://example.com/',
    codigo: 'https://github.com/',
    video: '',
    apresentacao: '',
    imagem: '',
    destaque: false,
  },
]

// Projetos da vitrine da página inicial: primeiro os marcados como destaque,
// completando com os demais (na ordem da lista) até o limite.
export function projetosEmDestaque(limite = 3) {
  const destaques = projetos.filter((p) => p.destaque)
  const demais = projetos.filter((p) => !p.destaque)
  return [...destaques, ...demais].slice(0, limite)
}
