// URLs que saíram do ar e continuam recebendo tráfego, links e citações.
//
// Este módulo é a única fonte dessas rotas: o next.config.ts monta os 308 a
// partir dele e o blog usa o mesmo mapa para reescrever os links que os
// próprios artigos fazem entre si (a Airticles publica esses links apontando
// para o subdomínio dela, e alguns apontam para posts que ela já removeu).
//
// Não importe nada de React nem de `next/*` aqui: o next.config.ts avalia este
// arquivo fora do bundle da aplicação.

/** Post removido do CMS. `id` é o identificador da URL antiga /blog/<id>, e
 *  `slug` o endereço amigável que ele tinha enquanto estava no ar. */
export type PostAposentado = {
  id: number
  slug?: string
  /** Rota viva que responde à mesma pergunta do post removido. */
  destino: string
}

// Os três posts que a auditoria de 17/09/2026 encontrou em 404 e que o CMS não
// devolve mais em nenhuma página da listagem. O destino de cada um é a rota que
// responde à mesma dúvida — 404 com tráfego vira 308 para conteúdo equivalente,
// e não para a home, que o Google trataria como soft 404.
export const POSTS_APOSENTADOS: PostAposentado[] = [
  {
    // Crédito com garantia real: 309 impressões em 3 meses, posição 10,8, e é
    // o segundo post mais citado pela IA do Google. O post de garantia real
    // cobre o mesmo instrumento.
    id: 20662,
    slug: 'credito-com-garantia-real-como-funciona-e-quando-faz-sentido',
    destino:
      '/blog/garantia-real-por-que-esse-modelo-de-protecao-pesa-mais-que-qualquer-promessa-verbal',
  },
  {
    // Investir em terreno antes da incorporação → a tese de terreno é a etapa
    // que o post descrevia.
    id: 20664,
    slug: 'investir-em-terreno-antes-da-incorporacao-vale-a-pena',
    destino: '/blog/tese-de-terreno-a-primeira-etapa-que-decide-o-sucesso-da-incorporacao',
  },
  {
    // Quanto rende R$ 100 mil no ARI: pergunta numérica. O simulador responde
    // com o número do próprio produto, o que nenhum post substitui.
    id: 20666,
    slug: 'quanto-rende-r-100-mil-investidos-no-ari-frente-a-cdb-e-poupanca',
    destino: '/simulador',
  },
]

/** Slug aposentado → destino. Usado na reescrita dos links dentro dos artigos. */
export const DESTINO_POR_SLUG_APOSENTADO: Record<string, string> = Object.fromEntries(
  POSTS_APOSENTADOS.filter((p) => p.slug).map((p) => [p.slug as string, p.destino]),
)

/** Páginas .html do site anterior. Seguiam em 404 desde a migração, e
 *  aquarela.html ainda aparecia na posição 1,8 do Search Console. */
export const PAGINAS_ANTIGAS: { origem: string; destino: string }[] = [
  // Empreendimento e listagem de empreendimentos: a rota regional é a que
  // trata de produto no litoral catarinense.
  { origem: '/aquarela.html', destino: '/portobelo' },
  { origem: '/empreendimentos.html', destino: '/portobelo' },
  // Páginas voltadas a quem tem terreno ou incorpora: método e governança.
  { origem: '/incorporador.html', destino: '/sobre' },
  { origem: '/negocieseuterreno.html', destino: '/sobre' },
]

/** Domínio canônico, sem www. Serve ao 308 de host no next.config. */
export const HOST_CANONICO = 'arck1pro.com.br'
