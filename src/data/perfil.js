// Edite este arquivo com as suas informações pessoais.
export const perfil = {
  nome: 'Daniel Tavares',
  apelido: 'dandev',
  profissao: 'Desenvolvedor de Software',
  area: 'Tecnologia e Desenvolvimento',
  cargo: 'Desenvolvedor Front-End em formação',
  resumo:
    'Estudante de Análise e Desenvolvimento de Sistemas, apaixonado por criar interfaces web acessíveis, rápidas e fáceis de usar. Aqui você encontra meus projetos, vídeos e apresentações.',
  formacao: 'Análise e Desenvolvimento de Sistemas',

  // Indicador de disponibilidade na Home (mude para false para esconder)
  disponivel: true,
  textoDisponibilidade: 'Disponível para oportunidades',

  // Habilidades por stack (painel de "patrocinadores" da Home).
  // Liste só tecnologias que você usa de verdade; o logo vem de
  // components/home/habilidades/marcas.js pelo nome. Stack vazia não aparece.
  habilidades: [
    { categoria: 'Front-end', itens: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
    { categoria: 'Back-end', itens: ['Python', 'FastAPI', 'Node.js'] },
    { categoria: 'Banco de dados', itens: ['PostgreSQL', 'MySQL'] },
    { categoria: 'Ferramentas', itens: ['Git', 'GitHub', 'VS Code'] },
    { categoria: 'Inteligência Artificial', itens: [] },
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
