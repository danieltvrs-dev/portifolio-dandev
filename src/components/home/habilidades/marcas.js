import {
  siReact,
  siJavascript,
  siHtml5,
  siTailwindcss,
  siPython,
  siFastapi,
  siNodedotjs,
  siPostgresql,
  siMysql,
  siGit,
  siGithub,
  siVite,
  siTypescript,
} from 'simple-icons'
import { vscode, css3 } from './iconesExtras.js'

// Converte um ícone do Simple Icons (SVG oficial, 24x24, licença CC0)
const si = (icone) => ({ titulo: icone.title, viewBox: '0 0 24 24', d: icone.path })

/**
 * Logos das tecnologias, pelo nome usado em perfil.js.
 * escala: ajuste óptico para as marcas parecerem do mesmo "peso"
 * (marcas cheias, como JavaScript, ficam um pouco menores; as finas e largas, maiores).
 * Tecnologia sem logo aqui aparece só com o nome.
 */
export const MARCAS = {
  React: { ...si(siReact), escala: 1.02 },
  JavaScript: { ...si(siJavascript), escala: 0.84 },
  HTML5: { ...si(siHtml5), escala: 0.94 },
  CSS3: { ...css3, escala: 0.98 },
  'Tailwind CSS': { ...si(siTailwindcss), escala: 1.12 },
  Python: { ...si(siPython), escala: 0.94 },
  FastAPI: { ...si(siFastapi), escala: 0.92 },
  'Node.js': { ...si(siNodedotjs), escala: 1 },
  PostgreSQL: { ...si(siPostgresql), escala: 1 },
  MySQL: { ...si(siMysql), escala: 1.18 },
  Git: { ...si(siGit), escala: 0.9 },
  GitHub: { ...si(siGithub), escala: 0.92 },
  'VS Code': { ...vscode, escala: 0.9 },
  Vite: { ...si(siVite), escala: 0.96 },
  TypeScript: { ...si(siTypescript), escala: 0.84 },
}

// Nomes alternativos usados nos projetos
export const APELIDOS = { HTML: 'HTML5', CSS: 'CSS3', Node: 'Node.js', Tailwind: 'Tailwind CSS' }

export function marcaDe(nome) {
  return MARCAS[nome] ?? MARCAS[APELIDOS[nome]] ?? null
}
