import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, CircleAlert, FileText, House, Scale, ShieldCheck } from 'lucide-react'
import RouteHero from '@/app/components/RouteHero'
import { WHATSAPP_URL } from '@/lib/contato'
import {
  AVISO_REGULATORIO,
  OG_IMAGE,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site'
import s from './confianca.module.css'

// Página de confiança.
//
// Existe porque a demanda já existe e não tinha onde cair: o site aparece em
// posição 1 para "é confiável?", "golpe?", "riscos" e "vale a pena?" e essas
// consultas chegavam na home ou em /ari, que respondem outra pergunta. É o
// conteúdo de fundo de funil com maior chance de ser citado junto com o nome da
// marca, inclusive em resposta de IA.
//
// Regra editorial desta página: nada aqui afirma o que não pode ser conferido.
// Os riscos vêm com nome e o bloco de verificação ensina o leitor a checar por
// fora, o que é o oposto do que uma página de fachada faria.

const URL = `${SITE_URL}/confianca`

const DESCRIPTION =
  'Como a ARCK1PRO estrutura o ARI: contrato de SCP, garantia real de 200% em cartório, os riscos do produto e o passo a passo para verificar tudo.'

export const metadata: Metadata = {
  title: 'A ARCK1PRO é confiável? Garantias, riscos e como verificar',
  description: DESCRIPTION,
  alternates: { canonical: '/confianca' },
  openGraph: {
    type: 'article',
    locale: 'pt_BR',
    siteName: SITE_NAME,
    url: '/confianca',
    title: 'A ARCK1PRO é confiável? Garantias, riscos e como verificar',
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
}

const camadas = [
  {
    n: '01',
    title: 'Contrato de SCP, regido pelo Código Civil',
    text: 'O investidor entra como sócio participante de uma Sociedade em Conta de Participação. A relação é contratual e está no Código Civil Brasileiro — os direitos ficam formalizados em contrato, não em apresentação comercial.',
  },
  {
    n: '02',
    title: 'Garantia real de 200% em unidades registradas',
    text: 'Cada participação é garantida por 200% do valor investido em unidades imobiliárias do próprio empreendimento, registradas em cartório. A garantia é verificável na matrícula do imóvel, por certidão que qualquer pessoa pode solicitar.',
  },
  {
    n: '03',
    title: 'Imóvel físico reservado em seu nome',
    text: 'Além das unidades futuras, um imóvel físico de propriedade da incorporadora fica reservado como garantia no nome do investidor durante todo o prazo do contrato.',
  },
  {
    n: '04',
    title: 'Quem estrutura não é quem executa',
    text: 'A ARCK1PRO estrutura e governa; a Harpaluus Incorporadora executa e assina o empreendimento. A separação de papéis é o que permite auditar cada etapa por fora, e o capital do ARI fica segregado do caixa operacional da obra.',
  },
]

const verificacoes = [
  {
    title: 'Peça o contrato antes de qualquer transferência',
    text: 'Leia as cláusulas de garantia, prazo, forma de pagamento e saída. Nenhuma operação séria pede aporte antes de contrato assinado — e nada aqui é feito por acordo verbal.',
  },
  {
    title: 'Confira a matrícula das unidades dadas em garantia',
    text: 'As unidades que lastreiam a operação estão registradas em cartório. Solicite certidão atualizada no registro de imóveis competente e confira se a garantia está averbada.',
  },
  {
    title: 'Confira o registro da incorporação',
    text: 'A incorporação de um empreendimento é registrada no registro de imóveis, conforme a Lei 4.591/1964. Peça o número do registro e confirme na serventia.',
  },
  {
    title: 'Verifique as empresas nos órgãos públicos',
    text: 'Consulte o CNPJ da estruturadora e da incorporadora na Receita Federal e as certidões negativas. Peça o cartão CNPJ de cada entidade envolvida na operação.',
  },
  {
    title: 'Visite o escritório e a região',
    text: 'A operação é presencial e concentrada no litoral catarinense. O escritório fica na Av. João Manoel Jacques, 160, sala 1Z, Balneário Perequê, Porto Belo (SC), e os empreendimentos podem ser visitados.',
  },
  {
    title: 'Pergunte o que não está escrito',
    text: 'Se alguma informação desta página não for confirmada por documento na sua análise, não avance. Uma estrutura que depende de confiança cega não é uma estrutura.',
  },
]

const riscos = [
  {
    title: 'Liquidez baixa',
    text: 'O capital fica comprometido até o fim do contrato, com prazos de 18, 24 ou 36 meses. Não há resgate antecipado como em um CDB com liquidez diária. Capital que pode ser necessário no curto prazo não deve entrar.',
  },
  {
    title: 'Retorno contratado, e não garantido por terceiro',
    text: 'A faixa de 1,5% a 3% ao mês é definida em contrato conforme aporte, prazo e forma de recebimento. A remuneração está atrelada ao resultado da estruturação da incorporação, e o risco é o da própria operação imobiliária.',
  },
  {
    title: 'Não é produto bancário e não tem FGC',
    text: 'O ARI não é depósito bancário nem título de renda fixa. Não há cobertura do Fundo Garantidor de Créditos. A proteção do investidor é a garantia real registrada em cartório, e não um fundo setorial.',
  },
  {
    title: 'Não é oferta pública de valores mobiliários',
    text: 'A estrutura é uma SCP de acesso restrito, com grupos de 8 a 17 investidores por empreendimento e aporte mínimo de R$ 50 mil. Não se trata de oferta pública registrada na CVM, e o acesso depende de qualificação prévia.',
  },
  {
    title: 'Concentração geográfica e setorial',
    text: 'A operação atua somente no litoral de Santa Catarina e somente em incorporação de alto padrão. É especialização, e também concentração: um ciclo adverso na região afeta a carteira inteira.',
  },
]

const faqs = [
  {
    q: 'A ARCK1PRO é golpe?',
    a: 'Não. A ARCK1PRO é uma estruturadora de incorporações com escritório físico em Porto Belo (SC) e vinte anos de atuação no litoral catarinense, e o ARI é formalizado em contrato de Sociedade em Conta de Participação regido pelo Código Civil, com garantia real averbada na matrícula das unidades em cartório. Nada disso depende da nossa palavra: contrato, matrícula das unidades, registro da incorporação e CNPJ das empresas são documentos que você pode exigir e conferir em cartório e nos órgãos públicos. A seção "Como verificar" desta página explica onde checar cada item antes de transferir qualquer valor.',
  },
  {
    q: 'O ARI é um investimento seguro?',
    a: 'O ARI tem quatro camadas de proteção: contrato regido pelo Código Civil, garantia real de 200% do valor investido em unidades registradas em cartório, um imóvel físico da incorporadora reservado em nome do investidor e a separação entre quem estrutura e quem executa a obra. Isso reduz o risco, mas não o elimina: é um investimento de liquidez baixa, sem cobertura do FGC, cujo retorno depende do resultado da operação de incorporação. Segurança aqui significa garantia registrada e regra contratual clara, não ausência de risco.',
  },
  {
    q: 'O que acontece com o meu capital se a obra atrasar?',
    a: 'A remuneração do investidor vem da operação de incorporação, e não do avanço físico da obra: é essa separação que estrutura o ARI. O contrato define prazo e forma de pagamento independentemente do cronograma da construção, e a garantia real permanece averbada durante todo o período. Peça que essa cláusula seja apontada no contrato antes de assinar.',
  },
  {
    q: 'Posso resgatar antes do prazo?',
    a: 'Não. O capital fica comprometido até o vencimento do contrato, que pode ser de 18, 24 ou 36 meses. O ARI não tem liquidez diária nem resgate antecipado, e é por isso que ele não substitui a reserva de emergência — ele concorre com a parcela do patrimônio destinada a prazo mais longo.',
  },
  {
    q: 'O ARI é fiscalizado pela CVM?',
    a: 'O ARI é uma Sociedade em Conta de Participação de acesso restrito, regida pelo Código Civil, e não uma oferta pública de valores mobiliários registrada na CVM. O acesso é por qualificação prévia, em grupos de 8 a 17 investidores por empreendimento. A proteção do investidor vem do contrato e da garantia real registrada em cartório, e as informações deste site têm caráter informativo.',
  },
  {
    q: 'Por que o rendimento é isento de Imposto de Renda?',
    a: 'A operação é estruturada para se enquadrar nas regras legais de tributação da SCP, em que a sociedade recolhe o tributo e o resultado distribuído ao sócio participante pessoa física chega líquido. O rendimento que você vê declarado já é o valor líquido. Vale confirmar o enquadramento com o seu contador antes de aportar.',
  },
  {
    q: 'Quem é a ARCK1PRO e quem executa os empreendimentos?',
    a: 'A ARCK1PRO é o hub de método, governança e capital intelectual: ela estrutura cada empreendimento da tese de terreno ao registro da incorporação, com vinte anos de atuação e mais de 350 empreendimentos desenvolvidos no período. A execução é da Harpaluus Incorporadora, que assina as obras. O ARI é o instrumento de captação, e o Instituto Futurus capacita os corretores autônomos do ecossistema.',
  },
  {
    q: 'Qual o valor mínimo e como é o acesso?',
    a: 'O aporte mínimo é de R$ 50 mil e o acesso acontece por qualificação: você envia seus dados, a equipe de estruturação avalia o perfil e, havendo aderência, apresenta as operações abertas. Cada empreendimento forma um grupo restrito de 8 a 17 investidores, o que preserva a governança e o alinhamento entre os sócios.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': URL,
      url: URL,
      name: 'A ARCK1PRO é confiável? Garantias, riscos e como verificar',
      description: DESCRIPTION,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': ORGANIZATION_ID },
      publisher: { '@id': ORGANIZATION_ID },
      inLanguage: 'pt-BR',
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Confiança e governança', item: URL },
      ],
    },
  ],
}

// Ícone de cada camada de proteção, na ordem de `camadas`.
const ICONES_CAMADA = [FileText, ShieldCheck, House, Scale]

export default function ConfiancaPage() {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <RouteHero
        eyebrow="Confiança e governança"
        titulo="A ARCK1PRO é confiável?"
        texto="A resposta curta, as garantias que existem, os riscos que existem também e o passo a passo para você conferir cada um por fora."
        acoes={
          <>
            <a href="#verificar" className="ds-pill ds-pill--branco">
              Como verificar <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
            </a>
            <a href="#riscos" className={`ds-pill ${s.pillContorno}`}>
              Ver os riscos ↓
            </a>
          </>
        }
      />

      {/* Resposta direta no topo, em parágrafo único. É o formato que a
          busca conversacional e os recursos de IA extraem como resposta —
          e também o que o leitor desconfiado quer ler primeiro. */}
      <section className="ds-secao">
        <div className="ds-container reveal">
          <div className={s.cabeca}>
            <h2 className="ds-h2">A resposta direta</h2>
          </div>
          <div className={s.resposta}>
            <p className={s.respostaCurta}>
              <strong>Sim, e a verificação não depende de nós.</strong> A ARCK1PRO é uma
              estruturadora de incorporações com escritório físico em Porto Belo (SC), vinte anos
              de atuação e mais de 350 empreendimentos desenvolvidos no período. O{' '}
              <Link href="/ari" className={s.link}>ARI</Link> é formalizado em contrato de Sociedade em Conta de
              Participação, regido pelo Código Civil, com garantia real de 200% do valor
              investido em unidades imobiliárias registradas em cartório e um imóvel físico da
              incorporadora reservado em nome do investidor.
            </p>
            <p className="ds-texto">
              Nada disso precisa ser aceito por confiança: contrato, matrícula das unidades,
              registro da incorporação e CNPJ das empresas são documentos que você pode exigir e
              conferir em cartório e nos órgãos públicos antes de qualquer transferência. É o que
              esta página explica como fazer — junto com os riscos reais do produto, que também
              existem e estão listados aqui.
            </p>
          </div>
        </div>
      </section>

      {/* As camadas de garantia */}
      <section className="ds-secao ds-secao--cinza">
        <div className="ds-container reveal">
          <div className={s.cabeca}>
            <h2 className="ds-h2">As quatro camadas de proteção</h2>
          </div>

          <div className={s.camadas}>
            {camadas.map((c, i) => {
              const Icone = ICONES_CAMADA[i] ?? ShieldCheck
              return (
                <article key={c.n} className={`ds-card ${s.camada}`}>
                  <div className={s.camadaTopo}>
                    <span className="ds-icone">
                      <Icone size={16} strokeWidth={1.8} aria-hidden />
                    </span>
                    <span className="ds-meta">{c.n}</span>
                  </div>
                  <h3 className="ds-h3">{c.title}</h3>
                  <p className="ds-texto">{c.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Como verificar: título e introdução numa coluna, o passo a passo
          num trilho vertical na outra. */}
      <section id="verificar" className={`ds-secao ${s.ancora}`}>
        <div className={`ds-container reveal ${s.duasColunas}`}>
          <div className={s.lateral}>
            <h2 className="ds-h2">Como verificar por conta própria</h2>
            <p className="ds-lead">
              Seis conferências que não dependem de nenhuma informação que a gente forneça. Faça
              todas antes de aportar — com a ARCK1PRO ou com qualquer outra estruturadora.
            </p>
          </div>

          <ol className={s.passos}>
            {verificacoes.map((v, i) => (
              <li key={v.title} className={s.passo}>
                <span aria-hidden className={s.numero}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className={s.passoCorpo}>
                  <h3 className="ds-h3">{v.title}</h3>
                  <p className="ds-texto">{v.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Os riscos, em cinza-claro: separa o que protege do que expõe. */}
      <section id="riscos" className={`ds-secao ds-secao--cinza ${s.ancora}`}>
        <div className={`ds-container reveal ${s.duasColunas}`}>
          <div className={s.lateral}>
            <h2 className="ds-h2">Os riscos, ditos por nós</h2>
            <p className="ds-lead">
              Uma operação que esconde o risco está pedindo confiança no lugar de dar informação.
              Estes são os pontos que fazem o ARI não servir para todo mundo.
            </p>
          </div>

          <div className={s.riscos}>
            {riscos.map((r) => (
              <article key={r.title} className={`ds-card ${s.risco}`}>
                <span className="ds-icone">
                  <CircleAlert size={16} strokeWidth={1.8} aria-hidden />
                </span>
                <div className={s.riscoCorpo}>
                  <h3 className="ds-h3">{r.title}</h3>
                  <p className="ds-texto">{r.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ds-secao">
        <div className="ds-container reveal">
          {/* Título numa coluna, perguntas na outra. */}
          <div className="ds-faq">
            <h2 className="ds-h2">Perguntas que chegam antes da primeira conversa</h2>
            <div className="ds-faq__lista">
              {faqs.map((f, i) => (
                <details key={f.q} className="ds-faq__item" open={i === 0}>
                  <summary>{f.q}</summary>
                  <div className="ds-faq__resposta">
                    <p className="ds-texto">{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Fecho, a única faixa navy da página. As três rotas linkadas aqui
              são as que respondem a dúvida seguinte de quem chega por busca de
              reputação. */}
          <div className={s.fecho}>
            <div className={s.faixa}>
              <h2 className="ds-h2">Conferiu e quer conversar?</h2>
              <p className={`ds-lead ${s.faixaTexto}`}>
                Entenda a estrutura em detalhe na página do{' '}
                <Link href="/ari" className={s.link}>ARI</Link>, veja o retorno por capital e prazo no{' '}
                <Link href="/simulador" className={s.link}>simulador</Link> ou conheça a história e a
                governança em <Link href="/sobre" className={s.link}>sobre a ARCK1PRO</Link>.
              </p>
              <div className={s.acoes}>
                <Link href="/ari#comercial" className="ds-pill">
                  Solicitar qualificação{' '}
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-pill ds-pill--claro"
                >
                  Falar no WhatsApp
                </a>
              </div>
            </div>
            <p className={`ds-meta ${s.aviso}`}>{AVISO_REGULATORIO}</p>
          </div>
        </div>
      </section>
    </main>
  )
}
