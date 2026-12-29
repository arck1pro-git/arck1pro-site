import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'
import RouteHero from '@/app/components/RouteHero'
import BreadcrumbJsonLd from '@/app/components/BreadcrumbJsonLd'
import AriFaq from '@/app/(site)/ari/AriFaq'
import { ARI_FAQS } from '@/lib/ari-conteudo'
import { PRAZOS, taxaPara, taxaPct } from '@/lib/ari-taxas'
import { GUIAS, GUIA_SLUGS } from '@/lib/guias'
import { SITE_URL, jsonLdString } from '@/lib/site'
import SimuladorTabela from './SimuladorTabela'
import s from './simulador.module.css'

// Faixas de aporte da tabela oficial (teto inclusivo, ver lib/ari-taxas). As
// taxas são lidas da mesma função do simulador, nunca digitadas aqui.
const FAIXAS = [
  { rotulo: 'Até R$ 100 mil', capital: 100_000 },
  { rotulo: 'De R$ 100 mil a R$ 200 mil', capital: 200_000 },
  { rotulo: 'De R$ 200 mil a R$ 400 mil', capital: 400_000 },
  { rotulo: 'Acima de R$ 400 mil', capital: 400_001 },
]

const FAQS = ARI_FAQS.filter((f) =>
  ['Qual a diferença entre retorno mensal', 'O rendimento é realmente isento', 'Qual o aporte mínimo', 'O ARI é um investimento seguro'].some((q) =>
    f.q.startsWith(q),
  ),
)

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/simulador#faq`,
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export const metadata: Metadata = pageMetadata({
  title: 'Simulador de investimento: calcule o retorno do ARI · ARCK1PRO',
  description:
    'Simulador de investimento do ARI: veja quanto rende o seu capital por prazo e forma de recebimento, com rendimento isento de Imposto de Renda.',
  path: '/simulador',
})

// Página de uma coisa só: o simulador, sem as dobras de explicação que o /ari
// tem em volta dele. É uma variante do componente, e não o mesmo: aqui o prazo
// sai dos controles e os três aparecem juntos numa tabela. Serve para mandar o
// link direto a quem já entendeu o produto e só quer ver número. Abaixo dele
// ficam a tabela oficial de taxas, as perguntas frequentes e os guias.
//
// A hero é a mesma das demais rotas. Ela ocupa a primeira dobra inteira, então
// o simulador nasce abaixo dela — quem chegar pelo link precisa de uma rolagem
// para ver o campo. Em compensação o topo é escuro, que é o que o header pede:
// ele é creme nos dois estados e só ganha fundo depois de 24px de rolagem.
export default function SimuladorPage() {
  return (
    <main className={s.main}>
      <BreadcrumbJsonLd items={[{ name: 'Simulador', path: '/simulador' }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
      <RouteHero escala="grande" titulo={<>Simulador de investimento</>} />

      {/* Bem mais estreito que o contêiner de 1280px: o conteúdo é um campo,
          um par de botões e uma tabela de cinco colunas. */}
      <section className="ds-secao">
        <div className="reveal">
          <SimuladorTabela />
        </div>
      </section>

      {/* Como o cálculo funciona: a tabela oficial por faixa e prazo. */}
      <section className="ds-secao ds-secao--cinza">
        <div className={`reveal ${s.container}`}>
          <h2 className="ds-h2">Como a simulação é calculada</h2>
          <p className="ds-lead">
            O retorno do ARI é calculado em juros simples sobre o capital. A taxa ao mês depende
            da faixa de aporte e do prazo. No retorno no final, capital e rendimento são pagos no
            vencimento, com meio ponto percentual a mais por mês em relação ao retorno mensal.
          </p>
          <figure className={s.figura}>
            <div
              className={`${s.tabelaCard} ${s.tabelaCardBranco}`}
              tabIndex={0}
              role="region"
              aria-label="Taxa ao mês do ARI por faixa de aporte e prazo"
            >
              <table className={s.tabela}>
                <caption className="sr-only">Taxa ao mês do ARI por faixa de aporte e prazo, retorno mensal e no final</caption>
                <thead>
                  <tr>
                    <th scope="col">Faixa de aporte</th>
                    {PRAZOS.map((p) => (
                      <th key={p} scope="col">{p} meses</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {FAIXAS.map((f) => (
                    <tr key={f.rotulo}>
                      <th scope="row">{f.rotulo}</th>
                      {PRAZOS.map((p) => (
                        <td key={p}>
                          <span className={s.destaque}>{taxaPct(taxaPara('mensal', p, f.capital))}</span> mensal
                          <br />
                          <span className={s.destaque}>{taxaPct(taxaPara('final', p, f.capital))}</span> no final
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption className={`ds-meta ${s.legenda}`}>
              Taxas estimadas ao mês, definidas em contrato. Rentabilidade passada não garante resultado futuro.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Perguntas frequentes no .ds-faq do kit; os guias ficam na coluna do
          título, para quem quer entender antes de simular. */}
      <section className="ds-secao">
        <div className="ds-container reveal ds-faq">
          <div>
            <h2 className="ds-h2">Perguntas frequentes</h2>
            <nav aria-label="Guias do investidor" className={s.guias}>
              <p className="ds-texto">
                Quer entender antes de simular?{' '}
                <Link href="/ari" className="link-texto">Conheça o ARI</Link> ou leia os guias:
              </p>
              <ul>
                {GUIA_SLUGS.map((slug) => (
                  <li key={slug}>
                    <Link href={`/${slug}`} className="link-texto">{GUIAS[slug].nome}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <AriFaq items={FAQS} />
        </div>
      </section>
    </main>
  )
}
