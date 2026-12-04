import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Image from 'next/image'
import Link from 'next/link'
import RouteHero from '@/app/components/RouteHero'
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contato";
import BreadcrumbJsonLd from '@/app/components/BreadcrumbJsonLd'
import { EMPRESA, FUNDADORES, dataBR } from '@/lib/empresa'
import { BLOG } from '@/lib/links-paginas'

export const metadata: Metadata = pageMetadata({
  title: 'Sobre a ARCK1PRO: Método, Ecossistema e Governança',
  description:
    'A história, o método próprio e a governança da ARCK1PRO: vinte anos estruturando incorporações de alto padrão no litoral catarinense.',
  ogDescription:
    'A história, o método próprio e a governança da ARCK1PRO. Vinte anos de prática no litoral catarinense.',
  path: '/sobre',
})

const timeline = [
  {
    year: '2006',
    title: 'Desenvolvimento imobiliário',
    text: 'Início da jornada com a especialização no desenvolvimento de projetos de alto padrão.',
  },
  {
    year: '2008',
    title: 'Obra',
    text: 'Acompanhamento de obra, mobília e decoração de empreendimentos residenciais e comerciais.',
  },
  {
    year: '2018',
    title: 'Estruturação de negócios imobiliários',
    text: 'Estruturação do planejamento de marketing para empreendimentos e negociação de áreas estratégicas para incorporação.',
  },
  {
    year: '2020',
    title: 'Representação de fornecedores',
    text: 'Início da representação de fornecedores para obras, otimizando custos e logística para nossos parceiros.',
  },
  {
    year: '2021',
    title: 'Consultoria e gestão comercial',
    text: 'Lançamento da consultoria Incorphore Pro e do serviço de treinamento e gestão de times comerciais.',
  },
  {
    year: '2024',
    title: 'ARI · Ativo de Renda Imobiliária',
    text: 'Estruturação do Ativo de Renda Imobiliária, conectando investidores e incorporadores.',
  },
]

const ecossistema = [
  {
    name: 'ARCK1PRO',
    role: 'Hub central',
    text: 'O método, o capital intelectual e a governança do ecossistema. É o cérebro operacional de cada empreendimento, da tese de terreno ao registro da incorporação.',
  },
  {
    name: 'ARI',
    role: 'Motor de capital',
    text: 'Capta recursos de investidores para financiar a pré-incorporação. Estruturado como SCP, com retornos de 1,5% a 3% ao mês, garantia real em unidades registradas e isenção de IR para pessoa física.',
  },
  {
    name: 'Harpaluus',
    role: 'Incorporadora executora',
    text: 'Executa e assina os empreendimentos. Recebe da ARCK1PRO toda a estruturação técnica, jurídica e comercial, e é o rosto dos projetos para compradores e mercado.',
  },
  {
    name: 'Instituto Futurus',
    role: 'Braço comercial',
    text: 'Plataforma de capacitação de corretores autônomos. Forma profissionais especializados em vendas de alto valor no litoral catarinense, com foco no mercado de Porto Belo.',
  },
]

const pilares = [
  {
    title: 'Método próprio',
    text: 'Cinco etapas de negociação de terrenos com 50% de fechamento, BIM, ARI e processo documentado de ponta a ponta.',
  },
  {
    title: 'Capital estruturado',
    text: 'O ARI financia a pré-incorporação e elimina a dependência de banco na fase de maior retorno do ciclo.',
  },
  {
    title: 'Mercado estratégico',
    text: 'Porto Belo soma força natural de venda, cidades vizinhas consagradas e uma lacuna de profissionalismo pronta para ser ocupada.',
  },
  {
    title: 'Legado inteligente',
    text: 'Smart buildings, neuroarquitetura e sustentabilidade. Ativos que valem mais e se mantêm relevantes por décadas.',
  },
]

function FounderPhoto({
  src,
  name,
  role,
}: {
  src?: string
  name: string
  role: string
}) {
  return (
    <div
      className="rounded-lg overflow-clip lift"
      style={{
        position: 'relative',
        aspectRatio: '4 / 5',
        background: 'var(--brand-navy)',
        border: 'var(--line-1) solid rgba(0,16,49,0.1)',
      }}
    >
      {src ? (
        <>
          {/* Posicionada em absoluto, e não em fluxo. Com a imagem no fluxo, o
              height:100% não resolvia contra o aspect-ratio do card e cada foto
              impunha a própria proporção: a do Fabrício (1024x1535) deixava o
              card dele mais alto que o da Patrícia. Fora do fluxo, quem manda na
              altura é o aspect-ratio 4/5 do card, igual para os dois, e o
              object-fit corta o que sobra. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={name}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,16,49,0.6) 0%, transparent 45%)',
            }}
          />
        </>
      ) : (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            className="font-display text-base"
            style={{
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'rgba(236,235,231,0.4)',
            }}
          >
            Foto em breve
          </span>
        </div>
      )}
      <div style={{ position: 'absolute', left: 'var(--s-6)', bottom: 'var(--s-6)' }}>
        <p className="font-carla text-cream" style={{ fontSize: 'var(--fs-24)', lineHeight: 1 }}>
          {name}
        </p>
        <p
          className="font-display text-base"
          style={{
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--brand-gold-soft)',
            marginTop: 'var(--s-2)',
          }}
        >
          {role}
        </p>
      </div>
    </div>
  )
}

export default function SobrePage() {
  return (
    <main
      style={{
        marginTop: 'calc(var(--header-h) * -1)',
        position: 'relative',
        background: 'var(--brand-navy)',
      }}
    >
      <BreadcrumbJsonLd items={[{ name: 'Sobre', path: '/sobre' }]} />
      {/* DOBRA 1 — Abertura */}
      <RouteHero
        eyebrow="Nossa História"
        titulo={
          <>
            De escritório de projetos a{' '}
            <span className="text-gold-hero font-serif-italic font-normal">
              ecossistema imobiliário
            </span>
          </>
        }
        texto="A história de dois arquitetos que passaram anos estruturando o mercado imobiliário para terceiros e decidiram aplicar o mesmo método em projetos próprios."
      />

      <section
        className="section overflow-clip relative z-10"
        style={{
          background:
            'radial-gradient(ellipse 55% 55% at 100% 100%, rgba(0,16,49,0.13) 0%, transparent 100%), var(--surface)',
          paddingTop: 'var(--s-20)',
        }}
      >
        <div aria-hidden className="claro-dots" />
        <div className="container relative" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-24)' }}>
          {/* DOBRA 2 — Os fundadores */}
          <div className="reveal">
            <div style={{ textAlign: 'center', marginBottom: 'var(--s-12)' }}>
              <p
                className="font-display text-gold text-base"
                style={{ letterSpacing: '0.15em', marginBottom: 'var(--s-3)' }}
              >
                Os fundadores
              </p>
              <h2
                className="font-display text-4xl lg:text-6xl font-bold text-navy"
              >
                Duas jornadas, um ecossistema
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Fabrício. O id é o @id da Person no grafo de lib/empresa. */}
              <div id="fabricio-pavesi-junior" className="scroll-mt-[100px]" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-6)' }}>
                <FounderPhoto src="/fabhricio.webp" name="Fabhrício ARI" role="Fundador · Arquiteto" />
                <div
                  className="font-sans"
                  style={{ fontSize: 'var(--fs-15)', lineHeight: 1.8, color: 'var(--text)' }}
                >
                  <p style={{ margin: '0 0 var(--s-4)' }}>
                    Fabrício Pavesi Junior cresceu dentro do mercado da construção civil. Desde cedo
                    enxergou o projeto arquitetônico como ponto de partida de um negócio maior, e
                    formou-se arquiteto para atuar ao lado de incorporadores do litoral catarinense,
                    acompanhando de perto como os empreendimentos nascem, travam e prosperam.
                  </p>
                  <p style={{ margin: '0 0 var(--s-4)' }}>
                    Por anos estruturou incorporações para terceiros. Encontrava o terreno certo,
                    desenhava o produto que o mercado pedia e conduzia a captação de capital na fase
                    mais crítica. O método já estava completo, mas o resultado ficava com quem o
                    contratava.
                  </p>
                  <p style={{ margin: 0 }}>
                    Com a especialização em <Link href={BLOG.incorporacao} className="link-texto">incorporação imobiliária</Link>, passou a orientar incorporadores
                    de todo o Brasil interessados em atuar no <Link href={"/portobelo"} className="link-texto">litoral de Santa Catarina</Link>. A ARCK1PRO
                    começou como escritório de projetos e logo se tornou consultoria estratégica para
                    quem queria crescer na região.
                  </p>
                </div>
              </div>

              {/* Patrícia. O id é o @id da Person no grafo de lib/empresa. */}
              <div id="patricia-nunes-pavesi" className="scroll-mt-[100px]" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-6)' }}>
                <FounderPhoto src="/patricia-card.jpeg" name="Patrícia" role="Cofundadora · Arquiteta" />
                <div
                  className="font-sans"
                  style={{ fontSize: 'var(--fs-15)', lineHeight: 1.8, color: 'var(--text)' }}
                >
                  <p style={{ margin: '0 0 var(--s-4)' }}>
                    Patrícia construiu sua carreira na arquitetura com foco em gestão e viabilidade.
                    Para ela, um bom projeto é aquele que fecha conta, conquista aprovação e viabiliza
                    o lançamento. Essa leitura de processo complementa a visão de mercado de Fabrício.
                  </p>
                  <p style={{ margin: '0 0 var(--s-4)' }}>
                    Ao se unir a ele, trouxe rigor operacional para o que antes era intuição e método
                    informal. Juntos passaram a documentar, testar e refinar cada etapa, da negociação
                    do terreno ao lançamento.
                  </p>
                  <p style={{ margin: 0 }}>
                    A experiência acumulada virou processo, e o processo virou um método proprietário
                    que hoje sustenta todo o ecossistema.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Dados cadastrais: identificação legal verificável na Receita Federal. */}
          <div className="reveal" id="dados-da-empresa" style={{ scrollMarginTop: 100 }}>
            <div
              className="rounded-lg max-w-[820px] mx-auto"
              style={{ padding: 'var(--s-10)', background: '#ffffff', border: 'var(--line-1) solid rgba(0,16,49,0.1)' }}
            >
              <h2 className="font-display text-navy" style={{ fontSize: 'var(--fs-24)', fontWeight: 500, margin: 0 }}>
                Dados da empresa
              </h2>
              <dl
                className="font-sans grid grid-cols-1 sm:grid-cols-[auto_1fr]"
                style={{ columnGap: 'var(--s-8)', rowGap: 'var(--s-3)', margin: 'var(--s-6) 0 0', fontSize: 'var(--fs-15)', lineHeight: 1.6 }}
              >
                {[
                  ['Razão social', EMPRESA.razaoSocial],
                  ['CNPJ', EMPRESA.cnpj],
                  ['Situação', `${EMPRESA.situacao} desde ${dataBR(EMPRESA.inicioAtividade)}`],
                  ['Atividade principal', EMPRESA.atividadePrincipal],
                  ['Endereço', `${EMPRESA.endereco.rua}, ${EMPRESA.endereco.bairro}, ${EMPRESA.endereco.cidade}/${EMPRESA.endereco.uf}, CEP ${EMPRESA.endereco.cep}`],
                  ['Fundadores', FUNDADORES.map((f) => f.nome).join(' e ')],
                ].map(([rotulo, valor]) => (
                  <div key={rotulo} className="contents">
                    <dt className="text-navy" style={{ fontWeight: 600 }}>{rotulo}</dt>
                    <dd style={{ margin: 0, color: 'var(--text-muted)' }}>{valor}</dd>
                  </div>
                ))}
              </dl>
              <p className="font-sans" style={{ fontSize: 'var(--fs-12)', color: 'var(--text-faint)', margin: 'var(--s-6) 0 0' }}>
                Fonte: cadastro da Receita Federal, consultado em {dataBR(EMPRESA.consultadoEm)}.
              </p>
            </div>
          </div>

          {/* DOBRA 2 — Linha do tempo */}
          <div className="reveal">
            <div style={{ textAlign: 'center', marginBottom: 'var(--s-12)' }}>
              <p
                className="font-display text-gold text-base"
                style={{ letterSpacing: '0.15em', marginBottom: 'var(--s-3)' }}
              >
                A trajetória
              </p>
              <h2
                className="font-display text-4xl lg:text-6xl font-bold text-navy"
              >
                Os marcos que definiram a ARCK1PRO
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {timeline.map((item, i) => (
                <div
                  key={i}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4"
                  style={{
                    padding: 'var(--s-8) 0',
                    borderTop: i === 0 ? 'none' : 'var(--hairline) solid rgba(0,16,49,0.1)',
                  }}
                >
                  <div className="md:col-span-3">
                    <p
                      className="font-display text-gold"
                      style={{ fontSize: 'var(--fs-32)', fontWeight: 600, lineHeight: 1, margin: 0 }}
                    >
                      {item.year}
                    </p>
                  </div>
                  <div className="md:col-span-9">
                    <h3
                      className="font-display text-navy"
                      style={{ fontSize: 'var(--fs-20)', fontWeight: 500, margin: '0 0 var(--s-2)' }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="font-sans"
                      style={{
                        fontSize: 'var(--fs-15)',
                        lineHeight: 1.75,
                        color: 'var(--text-muted)',
                        margin: 0,
                        maxWidth: 680,
                      }}
                    >
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DOBRA 3 — O que é a ARCK1PRO */}
          <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p
                className="font-display text-gold text-base"
                style={{ letterSpacing: '0.15em', marginBottom: 'var(--s-3)' }}
              >
                O que é a ARCK1PRO
              </p>
              <h2
                className="font-display text-4xl font-bold text-navy"
              >
                Somos o método por trás de cada empreendimento
              </h2>
            </div>
            <div
              className="lg:col-span-8 font-sans"
              style={{ fontSize: 'var(--fs-16)', lineHeight: 1.85, color: 'var(--text)' }}
            >
              <p style={{ margin: '0 0 var(--s-5)' }}>
                A ARCK1PRO é o hub de inteligência e estruturação que viabiliza empreendimentos de
                alto padrão no litoral catarinense, do terreno ao lançamento.
              </p>
              <p style={{ margin: '0 0 var(--s-5)' }}>
                O mercado tradicional opera com gargalos: terrenos sem estrutura, capital escasso,
                projetos amadores e vendas mal conduzidas. A ARCK1PRO resolve cada um desses pontos
                com método próprio, capital inteligente e um ecossistema integrado.
              </p>
              <p style={{ margin: 0 }}>
                Trabalhamos exclusivamente para o nosso ecossistema. É assim que o método se mantém
                intacto e a qualidade se repete em cada projeto.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Dobra em navy. É a alternância clara → navy → clara da home: com uma
          superfície só do topo ao pé, uma página desta altura vira um bloco de
          texto sem respiro, e nada nela se destaca. */}
      <section
        className="section overflow-clip relative z-10"
        style={{ background: 'var(--navy-grad)' }}
      >
        <div aria-hidden className="navy-dots" />
        <div className="container relative" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-24)' }}>
          {/* DOBRA 5 — Missão e Visão */}
          <div className="reveal grid grid-cols-1 lg:grid-cols-2 gap-4">
            {[
              {
                label: 'Missão',
                text: 'Estruturar empreendimentos de alto padrão com método próprio, da identificação do terreno ao registro da incorporação, captando capital inteligente pelo ARI e transformando cada projeto em um ativo de referência no litoral catarinense.',
              },
              {
                label: 'Visão',
                text: 'Ser reconhecida como o maior ecossistema de estruturação de incorporação imobiliária do Brasil, com R$ 3 bilhões em VGV estruturado para incorporadoras do grupo e dezenas de empreendimentos tecnológicos e sustentáveis que redefinam o padrão de moradia e investimento no litoral catarinense.',
              },
            ].map((b) => (
              <div
                key={b.label}
                className="rounded-lg"
                style={{
                  padding: 'var(--s-10) var(--s-8)',
                  border: 'var(--line-1) solid rgba(236,235,231,0.14)',
                  background: 'rgba(236,235,231,0.05)',
                }}
              >
                <p
                  className="font-display text-gold text-base"
                  style={{
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    marginBottom: 'var(--s-4)',
                  }}
                >
                  {b.label}
                </p>
                <p
                  className="font-display text-cream"
                  style={{ fontSize: 'var(--fs-20)', fontWeight: 300, lineHeight: 1.55, margin: 0 }}
                >
                  {b.text}
                </p>
              </div>
            ))}
          </div>


          {/* DOBRA 6 — Os pilares */}
          <div className="reveal">
            <div style={{ textAlign: 'center', marginBottom: 'var(--s-10)' }}>
              <p
                className="font-display text-gold text-base"
                style={{ letterSpacing: '0.15em', marginBottom: 'var(--s-3)' }}
              >
                Os quatro pilares
              </p>
              <h2
                className="font-display text-4xl lg:text-6xl font-bold text-cream"
              >
                Os princípios que guiam produto, comunicação e crescimento
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {pilares.map((p, i) => (
                <div
                  key={p.title}
                  className="rounded-lg"
                  style={{
                    padding: 'var(--s-8)',
                    border: 'var(--line-1) solid rgba(236,235,231,0.14)',
                    background: 'rgba(236,235,231,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--s-3)',
                  }}
                >
                  <span className="font-display text-gold" style={{ fontSize: 'var(--fs-13)' }}>
                    0{i + 1}
                  </span>
                  <h3
                    className="font-display text-cream"
                    style={{ fontSize: 'var(--fs-20)', fontWeight: 500, margin: 0 }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="font-sans"
                    style={{ fontSize: 'var(--fs-14)', lineHeight: 1.7, color: 'rgba(236,235,231,0.75)', margin: 0 }}
                  >
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>


          {/* DOBRA 7 — CTA */}
          <div className="reveal" style={{ textAlign: 'center' }}>
            <h2
              className="font-display text-4xl font-bold 
 text-cream"
            >
              Quer entender o ecossistema por dentro?
            </h2>
            <p
              className="font-display"
              style={{
                fontSize: 'var(--fs-15)',
                lineHeight: 1.7,
                color: 'rgba(236,235,231,0.75)',
                maxWidth: 520,
                margin: '0 auto var(--s-8)',
              }}
            >
              Conheça o ARI ou fale direto com a equipe.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s-3)', justifyContent: 'center' }}>
              <Link href="/ari" className="btn btn--gold">
                Conhecer o ARI <ArrowUpRight className="arrow" size={16} strokeWidth={2} aria-hidden />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost-inv"
              >
                Fale com a equipe <ArrowUpRight className="arrow" size={16} strokeWidth={2} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
