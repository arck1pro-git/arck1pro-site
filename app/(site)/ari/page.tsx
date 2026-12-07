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
import { OG_IMAGE } from "@/lib/site";
import s from './ari.module.css'

export const metadata: Metadata = {
  title: 'ARI — Ativo de Renda Imobiliária com Garantia Real',
  description:
    'Ativo de Renda Imobiliária estruturado como SCP: garantia real de 200% em unidades registradas em cartório, isenção de IR e acesso por qualificação.',
  alternates: { canonical: '/ari' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'ARCK1PRO',
    url: '/ari',
    title: 'ARI — Ativo de Renda Imobiliária com Garantia Real · ARCK1PRO',
    description:
      'SCP com previsibilidade contratual, garantia real de 200% em unidades registradas em cartório e isenção de Imposto de Renda.',
    images: [OG_IMAGE],
  },
}

const metrics = [
  { value: '200%', label: 'de garantia real em ativos registrados em cartório' },
  { value: '0%', label: 'de IR sobre os rendimentos: o valor declarado já é líquido' },
  { value: 'R$ 50 mil', label: 'de aporte mínimo' },
  { value: '1,5% a 3%', label: 'de retorno estimado ao mês' },
]

const protecoes = [
  {
    n: '01',
    title: 'Contrato regido pelo Código Civil',
    text: 'A estrutura de Sociedade em Conta de Participação (SCP) é regida pelo Código Civil Brasileiro. Seus direitos ficam formalizados em contrato, e não em prospectos.',
  },
  {
    n: '02',
    title: 'Garantia de 200% em unidades futuras',
    text: 'Cada participação é garantida por 200% do valor investido em unidades imobiliárias registradas em cartório no próprio empreendimento em que você investe.',
  },
  {
    n: '03',
    title: 'Imóvel físico reservado como garantia',
    text: 'Um imóvel físico de propriedade da incorporadora fica reservado como garantia no seu nome durante todo o prazo do contrato.',
  },
]

const mercado = [
  { value: '+132%', label: 'de valorização do m² de Porto Belo em 2 anos', fonte: 'DWV Inteligência de Mercado' },
  { value: '#1', label: 'Porto Belo liderou o Brasil em VGV lançado em 2024 (R$ 11,45 bi)', fonte: 'ABRAINC / GeoBrain' },
  { value: 'R$ 13,47 bi', label: 'em VGV em desenvolvimento ativo no litoral catarinense', fonte: 'DWV Inteligência de Mercado' },
  { value: '100x', label: 'Porto Belo multiplicou o mercado imobiliário em 4 anos', fonte: 'ABRAINC / GeoBrain' },
]

const faqs = [
  {
    q: 'Qualquer pessoa pode investir?',
    a: 'Não. O ARI opera por seleção: somente investidores qualificados e criteriosamente selecionados poderão participar. Para cada nova incorporação formamos um grupo restrito de 8 a 17 investidores, o que preserva a governança da operação e o alinhamento entre os sócios. Por isso o acesso acontece mediante qualificação. Você preenche seus dados, nossa equipe avalia o seu perfil e havendo aderência, apresenta as operações abertas.',
  },
  {
    q: 'O ARI é um investimento seguro?',
    a: 'Sim. O ARI conta com três camadas de proteção: contrato regido pelo Código Civil, garantia de 200% em unidades futuras do empreendimento em que você investe e um imóvel físico de propriedade da incorporadora reservado como garantia no seu nome.',
  },
  {
    q: 'O rendimento é realmente isento de IR?',
    a: 'Sim. A operação é estruturada para se enquadrar nas regras legais que permitem a isenção de Imposto de Renda sobre os rendimentos. É o enquadramento correto da operação, e o rendimento declarado já é o rendimento líquido.',
  },
  {
    q: 'Qual a diferença entre retorno mensal e no final?',
    a: 'No retorno mensal, você recebe o rendimento todo mês durante o prazo contratado. No retorno no final, o capital e todo o rendimento são pagos de uma só vez no vencimento, e por isso o retorno aplicado é superior.',
  },
  {
    q: 'Qual o aporte mínimo?',
    a: 'O aporte mínimo é de R$ 50.000. Investidores com aportes maiores podem negociar condições específicas com a equipe de estruturação.',
  },
  {
    q: 'Preciso de experiência com mercado imobiliário?',
    a: 'Não. O ARI foi estruturado para o investidor que compreende o valor do litoral catarinense e prefere não operar diretamente no mercado. A ARCK1PRO cuida de toda a estruturação, governança e gestão do empreendimento.',
  },
  {
    q: 'O que é a ARCK1PRO?',
    a: 'A ARCK1PRO é a estruturadora do ecossistema, o hub de método, capital intelectual e governança que viabiliza empreendimentos de alto padrão no litoral catarinense. Funciona como o motor operacional que estrutura cada empreendimento do terreno ao lançamento, com método próprio desenvolvido em mais de vinte anos de atuação na região. O ARI é o instrumento de capital criado pela ARCK1PRO para financiar a fase mais estratégica desse ciclo.',
  },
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
      {/* Rich result de FAQ no Google. O objeto veio do trabalho de SEO que
          estava no remoto; o <script> que o renderizava vivia no JSX antigo. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
              No ARI, Ativo de Renda Imobiliária, você entra como sócio participante de um
              empreendimento no litoral de Santa Catarina e recebe retorno prefixado proporcional
              à performance do projeto. Você participa do resultado e também do processo de
              geração de valor, com previsibilidade e alinhamento direto com quem executa a obra.
            </p>
            <div className={s.aberturaApoio}>
              <p className="ds-texto">
                O ARI é capital direto com lastro real. Cada participação é garantida por 200% do
                valor investido em unidades imobiliárias registradas em cartório, uma proteção que
                um CRI, FII ou debênture dificilmente oferece da mesma forma.
              </p>
              <p className="ds-texto">
                O rendimento de 1,5% a 3% ao mês é isento de Imposto de Renda pelo enquadramento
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
              O investidor que compreendeu o litoral catarinense uma década atrás colheu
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
    </main>
  )
}
