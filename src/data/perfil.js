// Edite este arquivo com as suas informações pessoais.
export const perfil = {
  nome: 'Daniel Tavares',
  apelido: 'dandev',
  usuario: 'danieltvrs-dev', // aparece como @usuario na página inicial
  // Posicionamento: estudante de ADS construindo carreira em Engenharia de Software,
  // com especialização futura em Inteligência Artificial.
  // - cargo: título principal da Home
  // - profissao / area: textos curtos (crachá, introdução, rodapé)
  profissao: 'Futuro Engenheiro de Software',
  area: 'Análise e Desenvolvimento de Sistemas',
  cargo: 'Estudante de Análise e Desenvolvimento de Sistemas | Futuro Engenheiro de Software',
  resumo:
    'Sou estudante de Análise e Desenvolvimento de Sistemas, apaixonado por tecnologia, programação e inovação. Estou construindo minha trajetória na Engenharia de Software, buscando desenvolver soluções eficientes, escaláveis e inteligentes. Tenho especial interesse em Inteligência Artificial, Machine Learning e automação inteligente, áreas nas quais pretendo me aprofundar ao longo da minha carreira.',
  // Frase curta abaixo do título na Home
  chamada:
    'Estou construindo minha trajetória na Engenharia de Software, com interesse especial em Inteligência Artificial, Machine Learning e automação inteligente.',
  formacao: 'Análise e Desenvolvimento de Sistemas',

  // Seção "Sobre mim" (dentro do notebook): um item por parágrafo
  sobre: [
    'Sou estudante de Análise e Desenvolvimento de Sistemas e encontrei na programação uma forma de resolver problemas reais. Venho estudando o desenvolvimento de software em suas diferentes camadas (interfaces, back-end e bancos de dados) para entender como um sistema funciona de ponta a ponta.',
    'Meu objetivo é construir uma carreira sólida em Engenharia de Software e, a partir dessa base, me especializar em Inteligência Artificial.',
  ],
  objetivo: 'Engenharia de Software',
  especializacao: 'Inteligência Artificial',
  focoAtual: 'Desenvolvimento de sistemas e aplicações',
  // Áreas para onde a trajetória está direcionada
  interesses: [
    'Engenharia de Software',
    'Desenvolvimento de sistemas e aplicações',
    'Inteligência Artificial',
    'Machine Learning',
    'Automação inteligente',
    'Análise e Engenharia de Dados',
  ],

  // Indicador de disponibilidade na Home (mude para false para esconder)
  disponivel: true,
  textoDisponibilidade: 'Disponível para oportunidades',

  // Habilidades por stack (painel de "patrocinadores" da Home).
  // Liste só tecnologias que você usa de verdade; o logo vem de
  // components/home/habilidades/marcas.js pelo nome. Stack vazia não aparece.
  // Organizadas por área de conhecimento.
  habilidades: [
    { categoria: 'Desenvolvimento de Software', itens: ['Python', 'JavaScript'] },
    { categoria: 'Front-end', itens: ['React', 'HTML5', 'CSS3', 'Tailwind CSS'] },
    { categoria: 'Back-end', itens: ['FastAPI', 'Node.js'] },
    { categoria: 'Banco de Dados', itens: ['PostgreSQL', 'MySQL'] },
    { categoria: 'Ferramentas e Tecnologias', itens: ['Git', 'GitHub', 'VS Code'] },
    // Preencha quando tiver tecnologias de IA/dados para listar (vazia não aparece)
    { categoria: 'Inteligência Artificial e Dados', itens: [] },
  ],

  // Crachá da Home:
  // - foto: coloque sua foto em public/ (ex.: public/foto-daniel.jpg) e escreva 'foto-daniel.jpg'.
  //   Enquanto estiver vazio, o crachá mostra o monograma DT.
  // - curriculo: coloque o PDF em public/ (ex.: public/curriculo.pdf) e escreva 'curriculo.pdf'.
  foto: 'profile.png',
  // Enquadramento da foto (só o corte, a imagem não é alterada):
  // zoom > 1 aproxima; foco é o ponto da foto que fica no centro do recorte (x y).
  fotoEnquadramento: { zoom: 1.28, foco: '56% 22%' },
  curriculo: '',

  // Canais de contato (seção Contato, rodapé e crachá).
  // Deixe '' o que não quiser mostrar: canal vazio não aparece.
  // - email: também é o destino do formulário de contato (abre o app de e-mail do visitante)
  email: 'campostavaresdaniel@gmail.com',
  github: 'https://github.com/danieltvrs-dev',
  linkedin: 'https://www.linkedin.com/in/danieltvrs',
}
