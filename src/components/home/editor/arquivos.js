// Trechos de código "digitados" no editor do fundo da Home.
// Todos têm sintaxe válida. Para trocar, edite o texto ou adicione arquivos.
export const arquivos = [
  {
    nome: 'useProjetos.js',
    linguagem: 'js',
    rotulo: 'JavaScript',
    texto: `import { useEffect, useState } from 'react'

export function useProjetos(usuario) {
  const [projetos, setProjetos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const url = \`https://api.github.com/users/\${usuario}/repos\`
    fetch(url)
      .then((resposta) => resposta.json())
      .then((dados) => {
        const destaques = dados
          .filter((repo) => !repo.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
        setProjetos(destaques.slice(0, 6))
      })
      .finally(() => setCarregando(false))
  }, [usuario])

  return { projetos, carregando }
}`,
  },
  {
    nome: 'CardProjeto.jsx',
    linguagem: 'js',
    rotulo: 'JavaScript JSX',
    texto: `export default function CardProjeto({ titulo, tecnologias, link }) {
  return (
    <article className="card">
      <h3>{titulo}</h3>
      <ul className="tags">
        {tecnologias.map((tec) => (
          <li key={tec}>{tec}</li>
        ))}
      </ul>
      <a href={link} target="_blank" rel="noreferrer">
        Ver projeto
      </a>
    </article>
  )
}`,
  },
  {
    nome: 'estilos.css',
    linguagem: 'css',
    rotulo: 'CSS',
    texto: `.card {
  display: grid;
  gap: 0.75rem;
  padding: 1.5rem;
  border-radius: 16px;
  background: var(--superficie);
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-4px);
}

@media (max-width: 720px) {
  .card {
    padding: 1rem;
  }
}`,
  },
  {
    nome: 'analise.py',
    linguagem: 'py',
    rotulo: 'Python',
    texto: `import pandas as pd


def resumo_vendas(caminho: str) -> pd.DataFrame:
    """Agrupa as vendas por mês e calcula os totais."""
    vendas = pd.read_csv(caminho, parse_dates=["data"])
    vendas["mes"] = vendas["data"].dt.to_period("M")

    resumo = (
        vendas.groupby("mes")["valor"]
        .agg(["count", "sum", "mean"])
        .rename(columns={"count": "pedidos", "sum": "total"})
    )
    return resumo.round(2)


if __name__ == "__main__":
    print(resumo_vendas("vendas.csv").tail())`,
  },
  {
    nome: 'relatorio.sql',
    linguagem: 'sql',
    rotulo: 'SQL',
    texto: `SELECT
  c.nome,
  COUNT(p.id) AS total_pedidos,
  SUM(p.valor) AS valor_total
FROM clientes AS c
JOIN pedidos AS p ON p.cliente_id = c.id
WHERE p.criado_em >= '2026-01-01'
GROUP BY c.nome
HAVING SUM(p.valor) > 500
ORDER BY valor_total DESC
LIMIT 10;`,
  },
  {
    nome: 'index.html',
    linguagem: 'html',
    rotulo: 'HTML',
    texto: `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <title>Portfólio</title>
  </head>
  <body>
    <main id="app">
      <h1>Olá, mundo!</h1>
      <button type="button">Começar</button>
    </main>
    <script src="main.js"></script>
  </body>
</html>`,
  },
]
