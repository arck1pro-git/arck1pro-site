// Links no texto corrido das páginas fixas (guias e comparativos) para os
// artigos centrais de cada grupo do blog e para as páginas de conversão.
//
// Até dezembro/2026 essas páginas só ligavam o blog pelo menu e pelo rodapé:
// nenhum parágrafo apontava para um artigo, e os artigos centrais de cada grupo
// não recebiam a autoridade das páginas que mais aparecem no Google.
//
// Mesmas regras do linker dos artigos (lib/internal-links): palavra inteira,
// sigla só em maiúsculas, um link por parágrafo, um por destino, nunca para a
// própria página. O texto de origem não muda: llms-full.txt e JSON-LD seguem
// lendo as strings puras de lib/guias e lib/comparativos.

import { phraseRegex } from './internal-links'

/**
 * Artigos centrais de cada grupo (mapa de clusters de 02/12/2026), pelo slug
 * fixado na Airticles. Slug fixo não muda com o título; se um post sair do ar
 * ou trocar de endereço, é aqui que se corrige.
 */
export const BLOG = {
  ari: '/blog/ari-ativo-de-renda-imobiliaria-o-que-e-e-como-funciona-na-pratica',
  garantiaReal: '/blog/garantia-real-por-que-esse-modelo-de-protecao-pesa-mais-que-qualquer-promessa-verbal',
  scp: '/blog/scp-na-incorporacao-imobiliaria-entenda-beneficios-e-papel',
  incorporacao: '/blog/incorporacao-imobiliaria-como-funciona-e-como-participar-como-investidor',
  litoral: '/blog/por-que-o-litoral-catarinense-e-a-nova-fronteira-do-investimento-imobiliario',
  portoBeloOuBC: '/blog/porto-belo-ou-balneario-camboriu-onde-esta-a-maior-assimetria-de-valorizacao-no-litoral-catarinense',
  alienacaoFiduciaria: '/blog/alienacao-fiduciaria-de-imovel-como-funciona-essa-garantia-e-o-que-ela-protege',
  irAluguel: '/blog/imposto-de-renda-sobre-aluguel-como-funciona-aliquotas-e-como-declarar',
  ganhoDeCapital: '/blog/ganho-de-capital-na-venda-de-imovel-como-calcular-o-imposto-e-quando-ha-isencao',
  holding: '/blog/holding-patrimonial-quando-estruturar-seu-patrimonio-imobiliario-faz-sentido',
  selic2027: '/blog/projecao-da-selic-para-2027',
  investimentoImobiliario: '/blog/investimento-imobiliario-guia-do-investidor-sobre-tipos-riscos-e-retorno',
} as const

export interface RegraPagina {
  href: string
  frases: string[]
}

const regra = (href: string, ...frases: string[]): RegraPagina => ({ href, frases })

// Ordem = prioridade: páginas de conversão primeiro, depois termos específicos
// e, no fim, os termos genéricos dos artigos centrais.
export const REGRAS_PAGINAS: RegraPagina[] = [
  regra('/investimento-isento-de-imposto-de-renda', 'isentos de Imposto de Renda', 'isento de Imposto de Renda', 'isenção de Imposto de Renda', 'aplicações isentas'),
  regra('/ari-e-confiavel', 'camadas de proteção'),
  regra('/quanto-rende-100-mil', 'R$ 100 mil'),
  regra('/portobelo', 'Porto Belo'),
  regra('/investir-em-incorporacao-imobiliaria', 'investir em incorporação', 'investir na incorporação'),
  regra(BLOG.irAluguel, 'carnê-leão'),
  regra(BLOG.ganhoDeCapital, 'ganho de capital'),
  regra(BLOG.alienacaoFiduciaria, 'alienação fiduciária'),
  regra(BLOG.holding, 'holding'),
  regra(BLOG.selic2027, 'taxa básica', 'Selic'),
  regra(BLOG.scp, 'Sociedade em Conta de Participação'),
  regra(BLOG.incorporacao, 'fase de incorporação', 'incorporação de um empreendimento', 'margem da incorporação'),
  regra(BLOG.garantiaReal, 'garantia real', 'garantia é material'),
  regra(BLOG.litoral, 'litoral catarinense', 'litoral de Santa Catarina'),
  regra(BLOG.ari, 'Ativo de Renda Imobiliária'),
  regra(BLOG.investimentoImobiliario, 'investimento imobiliário'),
]

export const MAX_LINKS_PAGINA = 5

/** Trecho do texto que vira link. */
export interface LinkPlanejado {
  inicio: number
  fim: number
  href: string
}

/**
 * Decide, para cada texto da página (na ordem em que aparecem), qual trecho
 * vira link. Devolve um item por texto: o link ou null.
 */
export function planejarLinks(
  textos: string[],
  paginaAtual: string,
  regras: RegraPagina[] = REGRAS_PAGINAS,
  max: number = MAX_LINKS_PAGINA,
): (LinkPlanejado | null)[] {
  const compiladas = regras
    .filter((r) => r.href !== paginaAtual)
    .map((r) => ({ href: r.href, regexes: r.frases.map(phraseRegex) }))
  const usados = new Set<string>()
  let total = 0

  return textos.map((texto) => {
    if (total >= max) return null
    for (const r of compiladas) {
      if (usados.has(r.href)) continue
      for (const re of r.regexes) {
        const m = re.exec(texto)
        if (!m) continue
        usados.add(r.href)
        total += 1
        return { inicio: m.index, fim: m.index + m[0].length, href: r.href }
      }
    }
    return null
  })
}
