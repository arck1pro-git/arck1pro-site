import type { Metadata } from 'next'
import Link from 'next/link'
import AriFaq from './AriFaq'
import AriSimulador from './AriSimulador'
import RouteHero from '@/app/components/RouteHero'
import {
  ArrowUpRight,
  Building2,
  FileText,
  Home,
  Percent,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contato";
import BreadcrumbJsonLd from '@/app/components/BreadcrumbJsonLd'
import { jsonLdString } from '@/lib/site'
import { produtoAriJsonLd } from '@/lib/empresa'
import { pageMetadata } from '@/lib/seo'
import { BLOG } from '@/lib/links-paginas'
import { ARI_FAQS as faqs, ARI_METRICAS as metrics, ARI_PROTECOES as protecoes } from '@/lib/ari-conteudo'
import GuiasIncorporacaoSection, {
  type GuiaIncorporacaoItem,
} from '@/app/components/GuiasIncorporacaoSection'
import s from './ari.module.css'

const GUIAS_ARI: readonly GuiaIncorporacaoItem[] = [
  {
    slug: 'contrato-de-sociedade-em-conta-de-participacao-o-que-conferir-antes-de-assinar',
    tituloFallback: 'Contrato de SCP: o que conferir antes de assinar',
  },
  {
    slug: 'scp-uma-estrutura-para-participar-do-mercado-imobiliario',
    tituloFallback: 'SCP: Uma Estrutura para Participar do Mercado Imobiliário',
  },
  {
    slug: 'patrimonio-de-afetacao-o-que-e-e-como-protege-quem-investe-em-incorporacao',
    tituloFallback: 'Patrimônio de afetação: o que é e como protege o investidor',
  },
  {
    slug: 'arck1pro-e-confiavel-como-verificar-governanca-garantias-e-registros',
    tituloFallback: 'ARCK1PRO é confiável? Governança, garantias e registros',
  },
]

export const metadata: Metadata = pageMetadata({
  title: 'ARI: Ativo de Renda Imobiliária via SCP | ARCK1PRO',
  description:
    'Entenda como funciona o ARI da ARCK1PRO: participação em incorporação via SCP, prazos, proteções previstas em contrato e pontos a avaliar antes do aporte.',
  path: '/ari',
})

const mercado = [
  { value: '+132%', label: 'de valorização do m² de Porto Belo em 2 anos', fonte: 'DWV Inteligência de Mercado' },
  { value: '#1', label: 'Porto Belo liderou o Brasil em VGV lançado em 2024 (R$ 11,45 bi)', fonte: 'ABRAINC / GeoBrain' },
  { value: 'R$ 13,47 bi', label: 'em VGV em desenvolvimento ativo no litoral catarinense', fonte: 'DWV Inteligência de Mercado' },
  { value: '100x', label: 'Porto Belo multiplicou o mercado imobiliário em 4 anos', fonte: 'ABRAINC / GeoBrain' },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

// Ícones das fileiras, na ordem dos dados acima.
const metricIcons = [ShieldCheck, Percent, Wallet, TrendingUp]
const protecaoIcons = [FileText, Building2, Home]

export default function AriPage() {
  return (
    // O branco do <main> é o que aparece nos cantos arredondados da hero.
    <main
      style={{
        marginTop: 'calc(var(--header-h) * -1)',
        position: 'relative',
        background: '#ffffff',
      }}
    >
      <BreadcrumbJsonLd items={[{ name: 'ARI', path: '/ari' }]} />
      {/* Rich result de FAQ no Google. O objeto veio do trabalho de SEO que
          estava no remoto; o <script> que o renderizava vivia no JSX antigo. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }}
      />
      {/* O ARI como produto de investimento (taxas e aporte da tabela oficial). */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(produtoAriJsonLd()) }}
      />

      {/* DOBRA 1 — Hero */}
      <RouteHero
        escala="compacta"
        titulo={
          <>
            Um ativo de renda imobiliária no litoral de Santa Catarina, com retornos de até 3% ao
            mês e isento de IR
          </>
        }
        acoes={
          <>
            <Link href="#comercial" className="ds-pill ds-pill--branco">
              Solicitar avaliação <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
            </Link>
            <a href="#o-que-e" className={`ds-pill ${s.pillContorno}`}>
              Entenda o ativo ↓
            </a>
          </>
        }
      />

      {/* DOBRA 2 — O que é o ARI: título, abertura em duas colunas e as
          quatro métricas numa fileira de colunas separadas por fios. */}
      <section id="o-que-e" className="ds-secao scroll-mt-[100px]">
        <div className="ds-container reveal">
          <h2 className="ds-h2" style={{ maxWidth: '22ch' }}>
            Uma estrutura de investimento diferente de tudo que você conhece
          </h2>
          <div className={s.abertura}>
            <p className={s.aberturaLead}>
              No ARI, <Link href={BLOG.ari} className="link-texto">Ativo de Renda Imobiliária</Link>, você entra como sócio participante de um
              empreendimento no <Link href="/portobelo" className="link-texto">litoral de Santa Catarina</Link> e recebe retorno prefixado proporcional
              à performance do projeto. Você participa do resultado e também do processo de
              geração de valor, com previsibilidade e alinhamento direto com quem executa a obra.
            </p>
            <div className={s.aberturaApoio}>
              <p className="ds-texto">
                O ARI é capital direto com <Link href={BLOG.garantiaReal} className="link-texto">lastro real</Link>. Cada participação é garantida por 200% do
                valor investido em unidades imobiliárias registradas em cartório, <Link href="/ari-e-confiavel" className="link-texto">uma proteção</Link> que
                um CRI, FII ou debênture dificilmente oferece da mesma forma.
              </p>
              <p className="ds-texto">
                O rendimento de 1,5% a 3% ao mês é <Link href="/investimento-isento-de-imposto-de-renda" className="link-texto">isento de Imposto de Renda</Link> pelo enquadramento
                legal da estrutura. O valor declarado já é o rendimento líquido.
              </p>
            </div>
          </div>

          <ul className={`ds-colunas ${s.metricas}`} style={{ ['--cols' as string]: 4 }}>
            {metrics.map((m, i) => {
              const Icone = metricIcons[i]
              return (
                <li key={m.label} className="ds-coluna">
                  <span className="ds-icone">
                    <Icone size={16} strokeWidth={1.8} aria-hidden />
                  </span>
                  <p className="ds-numero" style={{ margin: 0 }}>{m.value}</p>
                  <p className="ds-texto">{m.label}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* DOBRA 3 — Simulação */}
      <section className="ds-secao ds-secao--cinza">
        <div className="ds-container reveal">
          <div className="ds-topo" style={{ gridTemplateColumns: '1fr' }}>
            <h2 className="ds-h2">Simule o seu retorno</h2>
          </div>

          <AriSimulador />

          <div className={s.simAcoes}>
            <Link href="#comercial" className="ds-pill">
              Solicitar qualificação <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
            </Link>
            <p className={`ds-meta ${s.simAviso}`}>
              Simulação com base nas taxas estimadas do ARI. Rentabilidade passada não garante
              resultado futuro. Valores arredondados para fins ilustrativos.
            </p>
          </div>
        </div>
      </section>

      {/* DOBRA 4 — Três camadas de proteção. Era uma faixa navy; no desenho
          novo vira seção branca com três cards claros. */}
      <section className="ds-secao">
        <div className="ds-container reveal">
          <div className="ds-topo">
            <h2 className="ds-h2">O ARI é um investimento seguro</h2>
            <p className="ds-lead">
              Três camadas de proteção independentes, formalizadas em contrato.
            </p>
          </div>

          <ul className={s.grade3} style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {protecoes.map((p, i) => {
              const Icone = protecaoIcons[i]
              return (
                <li key={p.n} className={`ds-card ${s.cardFlex}`}>
                  <div className={s.cardTopo}>
                    <span className="ds-icone">
                      <Icone size={16} strokeWidth={1.8} aria-hidden />
                    </span>
                    <span className="ds-meta">{p.n}</span>
                  </div>
                  <h3 className="ds-h3">{p.title}</h3>
                  <p className="ds-texto">{p.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* DOBRA 5 — O mercado */}
      <section className="ds-secao ds-secao--cinza">
        <div className="ds-container reveal">
          <div className="ds-topo">
            <h2 className="ds-h2">O litoral que não para de crescer</h2>
            <p className="ds-lead">
              O investidor que compreendeu o <Link href={BLOG.litoral} className="link-texto">litoral catarinense</Link> uma década atrás colheu
              resultados bem acima da média do mercado financeiro. O ARI estrutura exatamente essa
              exposição, com previsibilidade de retorno e proteção real do capital.
            </p>
          </div>

          <ul className={s.grade4} style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {mercado.map((d) => (
              <li key={d.label} className={`ds-card ${s.cardFlex}`}>
                <p className="ds-numero" style={{ margin: '0 0 12px' }}>{d.value}</p>
                <p className="ds-texto" style={{ color: 'var(--ds-tinta)' }}>{d.label}</p>
                <p className={`ds-meta ${s.fonte}`}>Fonte: {d.fonte}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DOBRA 6 — FAQ: título e introdução à esquerda, perguntas à direita. */}
      <section className="ds-secao">
        <div className="ds-container reveal ds-faq">
          <div>
            <h2 className="ds-h2">Tire suas dúvidas</h2>
            <p className="ds-lead" style={{ marginTop: 20, maxWidth: 420 }}>
              Se a sua pergunta não estiver aqui, encaminhe sua candidatura abaixo e nossa equipe
              de estruturação retoma o contato.
            </p>
          </div>

          <AriFaq items={faqs} />
        </div>
      </section>

      {/* DOBRA 7 — Candidatura. Era o formulário de captação; hoje a
          candidatura acontece na conversa com o comercial, então sobrou o
          texto que explica a seleção e um botão. É a única faixa navy da
          página, recuada das bordas como um card. */}
      <section className="ds-secao" style={{ paddingTop: 0 }}>
        <div className="ds-container reveal">
          <div id="comercial" className={s.faixa}>
            <h2 className="ds-h2">Candidate-se a uma posição no litoral de SC</h2>
            <div className={s.faixaApoio}>
              <p className="ds-lead">
                O ARI opera por seleção. Fale com a nossa equipe de estruturação: ela avalia o seu
                perfil antes de apresentar a operação disponível.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-pill ds-pill--branco"
              >
                Falar com o comercial <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>

      <GuiasIncorporacaoSection itens={GUIAS_ARI} cinza />
    </main>
  )
}
