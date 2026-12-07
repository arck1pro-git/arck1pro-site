import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import RouteHero from '@/app/components/RouteHero'
import { ArrowUpRight, Building2, Leaf, MapPin, Workflow } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contato";
import { pageMetadata } from '@/lib/seo'
import BreadcrumbJsonLd from '@/app/components/BreadcrumbJsonLd'
import { EMPRESA, FUNDADORES, dataBR } from '@/lib/empresa'
import { BLOG } from '@/lib/links-paginas'
import s from './sobre.module.css'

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
    Icone: Workflow,
    title: 'Método próprio',
    text: 'Cinco etapas de negociação de terrenos com 50% de fechamento, BIM, ARI e processo documentado de ponta a ponta.',
  },
  {
    Icone: Building2,
    title: 'Capital estruturado',
    text: 'O ARI financia a pré-incorporação e elimina a dependência de banco na fase de maior retorno do ciclo.',
  },
  {
    Icone: MapPin,
    title: 'Mercado estratégico',
    text: 'Porto Belo soma força natural de venda, cidades vizinhas consagradas e uma lacuna de profissionalismo pronta para ser ocupada.',
  },
  {
    Icone: Leaf,
    title: 'Legado inteligente',
    text: 'Smart buildings, neuroarquitetura e sustentabilidade. Ativos que valem mais e se mantêm relevantes por décadas.',
  },
]

const missaoVisao = [
  {
    label: 'Missão',
    text: 'Estruturar empreendimentos de alto padrão com método próprio, da identificação do terreno ao registro da incorporação, captando capital inteligente pelo ARI e transformando cada projeto em um ativo de referência no litoral catarinense.',
  },
  {
    label: 'Visão',
    text: 'Ser reconhecida como o maior ecossistema de estruturação de incorporação imobiliária do Brasil, com R$ 3 bilhões em VGV estruturado para incorporadoras do grupo e dezenas de empreendimentos tecnológicos e sustentáveis que redefinam o padrão de moradia e investimento no litoral catarinense.',
  },
]

// Card de foto do fundador no kit da salte: foto em cima (recorte 4:3 com o
// rosto no terço de cima), nome, papel e a história logo abaixo. O id é o @id
// da Person no grafo de lib/empresa.
function Fundador({
  id,
  src,
  name,
  role,
  children,
}: {
  id: string
  src: string
  name: string
  role: string
  children: ReactNode
}) {
  return (
    <article id={id} className={`ds-card ds-card--midia ${s.fundador}`}>
      <div className={`ds-card__img ${s.fundadorImg}`}>
        <Image
          src={src}
          alt={name}
          fill
          sizes="(min-width: 1024px) 620px, 100vw"
        />
      </div>
      <div className={`ds-card__corpo ${s.fundadorCorpo}`}>
        <div className={s.fundadorNome}>
          <h3 className="ds-h3">{name}</h3>
          <p className="ds-meta">{role}</p>
        </div>
        {children}
      </div>
    </article>
  )
}

export default function SobrePage() {
  return (
    // O branco do <main> aparece nos cantos que o arredondado da hero recorta,
    // igual à seção logo abaixo.
    <main
      style={{
        marginTop: 'calc(var(--header-h) * -1)',
        position: 'relative',
        background: '#ffffff',
      }}
    >
      <BreadcrumbJsonLd items={[{ name: 'Sobre', path: '/sobre' }]} />
      {/* DOBRA 1 — Abertura */}
      <RouteHero
        eyebrow="Nossa História"
        titulo="De escritório de projetos a ecossistema imobiliário"
        texto="A história de dois arquitetos que passaram anos estruturando o mercado imobiliário para terceiros e decidiram aplicar o mesmo método em projetos próprios."
      />

      {/* DOBRA 2 — Os fundadores */}
      <section className="ds-secao">
        <div className="ds-container reveal">
          <div className={s.cabeca}>
            <div>
              <p className="ds-eyebrow">Os fundadores</p>
              <h2 className="ds-h2">Duas jornadas, um ecossistema</h2>
            </div>
          </div>

          <div className={s.fundadores}>
            <Fundador id="fabricio-pavesi-junior" src="/fabhricio.webp" name="Fabhrício ARI" role="Fundador · Arquiteto">
              <p className="ds-texto">
                Fabrício Pavesi Junior cresceu dentro do mercado da construção civil. Desde cedo
                enxergou o projeto arquitetônico como ponto de partida de um negócio maior, e
                formou-se arquiteto para atuar ao lado de incorporadores do litoral catarinense,
                acompanhando de perto como os empreendimentos nascem, travam e prosperam.
              </p>
              <p className="ds-texto">
                Por anos estruturou incorporações para terceiros. Encontrava o terreno certo,
                desenhava o produto que o mercado pedia e conduzia a captação de capital na fase
                mais crítica. O método já estava completo, mas o resultado ficava com quem o
                contratava.
              </p>
              <p className="ds-texto">
                Com a especialização em <Link href={BLOG.incorporacao} className="link-texto">incorporação imobiliária</Link>, passou a orientar incorporadores
                de todo o Brasil interessados em atuar no <Link href="/portobelo" className="link-texto">litoral de Santa Catarina</Link>. A ARCK1PRO
                começou como escritório de projetos e logo se tornou consultoria estratégica para
                quem queria crescer na região.
              </p>
            </Fundador>

            <Fundador id="patricia-nunes-pavesi" src="/patricia-card.jpeg" name="Patrícia" role="Cofundadora · Arquiteta">
              <p className="ds-texto">
                Patrícia construiu sua carreira na arquitetura com foco em gestão e viabilidade.
                Para ela, um bom projeto é aquele que fecha conta, conquista aprovação e viabiliza
                o lançamento. Essa leitura de processo complementa a visão de mercado de Fabrício.
              </p>
              <p className="ds-texto">
                Ao se unir a ele, trouxe rigor operacional para o que antes era intuição e método
                informal. Juntos passaram a documentar, testar e refinar cada etapa, da negociação
                do terreno ao lançamento.
              </p>
              <p className="ds-texto">
                A experiência acumulada virou processo, e o processo virou um método proprietário
                que hoje sustenta todo o ecossistema.
              </p>
            </Fundador>
          </div>

          {/* Dados cadastrais: identificação legal verificável na Receita Federal. */}
          <div id="dados-da-empresa" className={`ds-card ${s.dados}`}>
            <h2 className="ds-h3">Dados da empresa</h2>
            <dl className={s.dadosLista}>
              {[
                ['Razão social', EMPRESA.razaoSocial],
                ['CNPJ', EMPRESA.cnpj],
                ['Situação', `${EMPRESA.situacao} desde ${dataBR(EMPRESA.inicioAtividade)}`],
                ['Atividade principal', EMPRESA.atividadePrincipal],
                ['Endereço', `${EMPRESA.endereco.rua}, ${EMPRESA.endereco.bairro}, ${EMPRESA.endereco.cidade}/${EMPRESA.endereco.uf}, CEP ${EMPRESA.endereco.cep}`],
                ['Fundadores', FUNDADORES.map((f) => f.nome).join(' e ')],
              ].map(([rotulo, valor]) => (
                <div key={rotulo} className={s.dadosLinha}>
                  <dt>{rotulo}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>
            <p className="ds-meta">
              Fonte: cadastro da Receita Federal, consultado em {dataBR(EMPRESA.consultadoEm)}.
            </p>
          </div>
        </div>
      </section>

      {/* DOBRA 3 — Linha do tempo, num trilho vertical com nós */}
      <section className="ds-secao ds-secao--cinza">
        <div className="ds-container reveal">
          <div className={s.cabeca}>
            <div>
              <p className="ds-eyebrow">A trajetória</p>
              <h2 className="ds-h2">Os marcos que definiram a ARCK1PRO</h2>
            </div>
          </div>

          <ol className={s.marcos}>
            {timeline.map((item) => (
              <li key={item.year} className={s.marco}>
                <span aria-hidden className={s.no} />
                <div className={s.marcoCorpo}>
                  <p className={s.ano}>{item.year}</p>
                  <h3 className="ds-h3">{item.title}</h3>
                  <p className={`ds-texto ${s.marcoTexto}`}>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* DOBRA 4 — O que é a ARCK1PRO */}
      <section className="ds-secao">
        <div className={`ds-container reveal ${s.oQueE}`}>
          <div>
            <p className="ds-eyebrow">O que é a ARCK1PRO</p>
            <h2 className="ds-h2">Somos o método por trás de cada empreendimento</h2>
          </div>
          <div className={s.oQueETexto}>
            <p className="ds-lead">
              A ARCK1PRO é o hub de inteligência e estruturação que viabiliza empreendimentos de
              alto padrão no litoral catarinense, do terreno ao lançamento.
            </p>
            <p className="ds-lead">
              O mercado tradicional opera com gargalos: terrenos sem estrutura, capital escasso,
              projetos amadores e vendas mal conduzidas. A ARCK1PRO resolve cada um desses pontos
              com método próprio, capital inteligente e um ecossistema integrado.
            </p>
            <p className="ds-lead">
              Trabalhamos exclusivamente para o nosso ecossistema. É assim que o método se mantém
              intacto e a qualidade se repete em cada projeto.
            </p>
          </div>
        </div>
      </section>

      {/* DOBRA 5 — Missão e Visão */}
      <section className="ds-secao ds-secao--cinza">
        <div className={`ds-container reveal ${s.missao}`}>
          {missaoVisao.map((b) => (
            <div key={b.label} className="ds-card">
              <p className="ds-eyebrow ds-eyebrow--dourado">{b.label}</p>
              <p className={s.missaoTexto}>{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DOBRA 6 — Os pilares */}
      <section className="ds-secao">
        <div className="ds-container reveal">
          <div className={s.cabeca}>
            <div>
              <p className="ds-eyebrow">Os quatro pilares</p>
              <h2 className="ds-h2">Os princípios que guiam produto, comunicação e crescimento</h2>
            </div>
          </div>

          <ul className="ds-colunas" style={{ ["--cols" as string]: 4 }}>
            {pilares.map(({ Icone, title, text }) => (
              <li key={title} className="ds-coluna">
                <span className="ds-icone">
                  <Icone size={16} strokeWidth={1.8} aria-hidden />
                </span>
                <h3 className="ds-h3">{title}</h3>
                <p className="ds-texto">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DOBRA 7 — CTA, a única faixa navy da página */}
      <section className={`ds-secao ${s.fecho}`}>
        <div className="ds-container reveal">
          <div className={s.faixa}>
            <h2 className="ds-h2">Quer entender o ecossistema por dentro?</h2>
            <p className={`ds-lead ${s.faixaTexto}`}>Conheça o ARI ou fale direto com a equipe.</p>
            <div className={s.acoes}>
              <Link href="/ari" className="ds-pill">
                Conhecer o ARI <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-pill ds-pill--claro"
              >
                Fale com a equipe <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
