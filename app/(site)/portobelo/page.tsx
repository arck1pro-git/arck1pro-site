import type { Metadata } from 'next'
import Image from 'next/image'
import footerImg from '@/public/footer.jpg'
import RouteHero from '@/app/components/RouteHero'
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contato";
import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'
import { BLOG } from '@/lib/links-paginas'
import BreadcrumbJsonLd from '@/app/components/BreadcrumbJsonLd'
import s from './portobelo.module.css'
import AriFaq from '@/app/(site)/ari/AriFaq'
import { SITE_URL, jsonLdString } from '@/lib/site'

// Perguntas de quem busca investir em Porto Belo. As respostas repetem só os
// dados já citados nas dobras desta página, com as mesmas fontes.
const faqs = [
  {
    q: 'Vale a pena investir em imóveis em Porto Belo?',
    a: 'Os dados apontam para um mercado em expansão: Porto Belo liderou o Brasil em VGV lançado em 2024, com R$ 11,45 bilhões, e vendeu 9.107 das 10.912 unidades lançadas, uma absorção de 83% (ABRAINC / GeoBrain). A oferta de alto padrão ainda é menor do que a procura.',
  },
  {
    q: 'Quanto os imóveis valorizaram em Porto Belo?',
    a: 'Mais de 300% em cinco anos, acima de Itapema (96%) e de Balneário Camboriú (82%) no mesmo período (FipeZAP).',
  },
  {
    q: 'Porto Belo ou Balneário Camboriú: onde investir?',
    a: 'Balneário Camboriú é um mercado consolidado, com terrenos escassos e m² de R$ 15.215 (FIPEZAP). Porto Belo está no ponto de inflexão: tem um terço da oferta de Itapema e recebe a demanda que não cabe mais nas duas vizinhas.',
  },
  {
    q: 'Quais obras estão previstas para a região?',
    a: 'Píer Oporto, Hard Rock Café sobre a água, golfe resort, marina e a reurbanização do Perequê. São mais de R$ 200 milhões em obras na região.',
  },
  {
    q: 'Como investir em Porto Belo sem comprar um imóvel?',
    a: 'Pelo ARI, o investidor entra como sócio participante de uma Sociedade em Conta de Participação em empreendimentos de alto padrão do litoral catarinense, com aporte mínimo de R$ 50.000 e garantia de 200% em unidades registradas em cartório.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/portobelo#faq`,
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export const metadata: Metadata = pageMetadata({
  // Título com a intenção de busca (investir em Porto Belo), e não o slogan da
  // página: o H1 e o visual continuam os mesmos.
  title: 'Investir em Porto Belo SC: valorização e dados · ARCK1PRO',
  description:
    'Investir em imóveis em Porto Belo: valorização acima de 300% em cinco anos, liderança do Brasil em VGV lançado em 2024 e a tese da ARCK1PRO para o alto padrão.',
  ogDescription:
    'A tese, os dados e a estruturação por trás do mercado de alto padrão de Porto Belo e da Costa Esmeralda.',
  path: '/portobelo',
})

const triade = [
  {
    name: 'Balneário Camboriú',
    tag: 'Consolidado',
    text: 'A referência do alto padrão vertical no Brasil, com um dos m² mais caros do país, a R$ 15.215 (FIPEZAP), agora superado por Itapema. Os terrenos são poucos e caros, e o ciclo de entrada de menor valor já se encerrou.',
  },
  {
    name: 'Itapema',
    tag: 'Em maturação',
    text: 'Hoje tem o m² mais valorizado do país, a R$ 15.226, à frente de Balneário Camboriú (FIPEZAP). Quem comprou na planta no começo dessa alta ganhou mais do que renderia qualquer aplicação no mesmo período.',
  },
  {
    name: 'Porto Belo',
    tag: 'Ponto de inflexão',
    text: 'Foi a cidade onde o mercado imobiliário mais cresceu em Santa Catarina em 2024, com mais vendas que Balneário Camboriú e Itapema. Tem um terço da oferta de Itapema para uma procura cada vez maior, fica ao lado de Bombinhas e recebe o excesso de demanda das duas vizinhas.',
  },
]


const porqueAgora = [
  {
    title: 'Megaobras e infraestrutura',
    text: 'Píer Oporto, Hard Rock Café sobre a água, golfe resort, marina e a reurbanização do Perequê. São mais de R$ 200 milhões em obras que devem segurar a valorização nos próximos cinco a dez anos.',
  },
  {
    title: 'Maturação acelerada',
    text: 'Porto Belo liderou o Brasil em VGV lançado em 2024, com R$ 11,45 bilhões, e valorizou mais de 300% em cinco anos. Ainda falta oferta de alto padrão para a procura que existe.',
  },
  {
    title: 'Herança de Balneário Camboriú',
    text: 'Quem não consegue mais comprar em Balneário Camboriú encontra em Porto Belo a próxima oportunidade, com preço ainda acessível e boa parte da valorização por vir.',
  },
]

const dados = [
  { kind: 'donut' as const, pct: 83, center: '83%', label: 'taxa de absorção: 9.107 unidades vendidas de 10.912 lançadas em Porto Belo', fonte: 'ABRAINC / GeoBrain' },
  { kind: 'donut' as const, pct: 25, center: '25%', label: 'do VGV lançado de SC (R$ 45 bi) veio só de Porto Belo (R$ 11,45 bi)', fonte: 'ABRAINC / GeoBrain' },
  { kind: 'num' as const, value: 'R$ 11,45 bi', label: 'Porto Belo, líder do Brasil em VGV lançado em 2024', fonte: 'ABRAINC / GeoBrain' },
  { kind: 'num' as const, value: '70 mil', label: 'visitantes na temporada de transatlânticos 2024/25', fonte: 'NSCtotal' },
]

const megaDestaque = [
  {
    tag: 'Píer Oporto · Rio Perequê',
    title: 'O píer que vai redefinir o entretenimento do litoral',
    text: 'Estrutura inovadora de lazer e sofisticação sobre as margens do Rio Perequê, com prazo de entrega de 36 meses e obras já em andamento.',
    stats: [
      { v: '8.274 m²', l: 'de área total' },
      { v: '28 lojas', l: 'em 9.458 m² comerciais' },
      { v: '226 vagas', l: '+ 50 vagas molhadas' },
      { v: 'Roda gigante', l: 'e rooftop panorâmico' },
    ],
  },
  {
    tag: 'Hard Rock Café Itapema',
    title: 'A única unidade do mundo inteiramente sobre a água',
    text: 'Instalada de forma exclusiva no Píer Oporto, será a primeira e única Hard Rock Café construída totalmente sobre o mar, com vista de 360°.',
    stats: [
      { v: '1.200 m²', l: 'de área' },
      { v: '360°', l: 'de vista para o mar' },
      { v: 'Única', l: 'do mundo sobre a água' },
      { v: 'Exclusiva', l: 'no Píer Oporto' },
    ],
  },
]

const megaOutros = [
  {
    title: 'Vivapark',
    text: 'O 1º "bairro parque" do país, conceito de urbanismo integrado localizado em Porto Belo.',
  },
  {
    title: 'Porto Belo Golf Resort',
    text: 'Da Wert Empreendimentos, com o 1º campo de golfe iluminado do Brasil e da América Latina, com 9 buracos.',
  },
  {
    title: 'Terra All Resort',
    text: 'Complexo hoteleiro e residencial localizado ao lado do campo de golfe, em Porto Belo.',
  },
  {
    title: 'Novo Shopping da Meia Praia',
    text: 'Projeto de R$ 100 milhões com inauguração prevista para 2026, com marcas como Eco Bistro e Ja Russe.',
  },
  {
    title: 'Marina de Itapema',
    text: 'Investimento de R$ 19 milhões no Canto da Praia, com capacidade para cerca de 400 embarcações.',
  },
  {
    title: 'Alargamento da faixa de areia',
    text: 'Avaliado em mais de R$ 100 milhões e com aval do IMA, deve impulsionar a valorização local em até 45%. Início previsto para 2025.',
  },
  {
    title: 'Reurbanização do Perequê',
    text: 'Projeto da ACIP em parceria com a Prefeitura, com design inspirado no oceano, espaços náuticos e novas áreas de lazer.',
  },
]

const valorizacao = [
  { label: 'Porto Belo', pct: 300, destaque: true },
  { label: 'Itapema', pct: 96, destaque: false },
  { label: 'Balneário Camboriú', pct: 82, destaque: false },
  { label: 'Ibovespa', pct: 54, destaque: false },
  { label: 'Dólar', pct: 48, destaque: false },
  { label: 'Poupança', pct: 28, destaque: false },
]

// As fotos estavam em public/ e a foto de cada um entra como background do
// círculo. As iniciais continuam no dado e aparecem se a foto faltar.
const celebridades = [
  { nome: 'Neymar Jr.', area: 'Jogador de futebol', iniciais: 'NJ', foto: '/neymar.webp' },
  { nome: 'Leonardo', area: 'Cantor', iniciais: 'L', foto: '/leonardo.webp' },
  { nome: 'Zezé Di Camargo', area: 'Cantor', iniciais: 'ZD', foto: '/zezedicamargo.webp' },
  { nome: 'Alexandre Pires', area: 'Cantor', iniciais: 'AP', foto: '/alexandrepires.webp' },
  { nome: 'Ratinho', area: 'Apresentador', iniciais: 'R', foto: '/ratinho.webp' },
  { nome: 'Fernando & Sorocaba', area: 'Dupla sertaneja', iniciais: 'FS', foto: '/fernandoesorocaba.webp' },
  { nome: 'Felipe Titto', area: 'Ator', iniciais: 'FT', foto: '/felipetitto.webp' },
  { nome: 'Rafael Nadal', area: 'Tenista', iniciais: 'RN', foto: '/rafaelnadal.webp' },
]

// Rosca no desenho dos gráficos da salte: trilho em linha fina, valor em navy
// e o número no centro em Plus Jakarta Sans.
function Donut({ pct, center, label }: { pct: number; center: string; label: string }) {
  const r = 46
  const c = 2 * Math.PI * r
  const filled = (pct / 100) * c
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label={`${center}: ${label}`} className={s.donut}>
      <circle cx="60" cy="60" r={r} fill="none" strokeWidth="8" className={s.donutTrilho} />
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${filled} ${c - filled}`}
        transform="rotate(-90 60 60)"
        className={s.donutValor}
      />
      <text
        x="60"
        y="60"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="26"
        fontWeight="600"
        className={s.donutTexto}
      >
        {center}
      </text>
    </svg>
  )
}

export default function PortoBeloPage() {
  return (
    <main className={s.main}>
      <BreadcrumbJsonLd items={[{ name: 'Porto Belo', path: '/portobelo' }]} />
      {/* DOBRA 1 — Abertura */}
      <RouteHero
        titulo={<>O litoral que redefiniu o Mercado imobiliário brasileiro</>}
        texto="Itapema, Porto Belo são cidades da Costa Esmeralda no litoral catarinense e concentram a atenção dos grandes investidores do Brasil e do exterior. A valorização não é moda: tem base econômica, geográfica e populacional que não se repete em nenhum outro trecho do litoral do país."
      />

      {/* DOBRAS 2 a 4 — o macro à esquerda, os dois desdobramentos à direita,
          separados por uma linha fina. */}
      <section className="ds-secao">
        <div className={`ds-container reveal ${s.abertura}`}>
          <div>
            <h2 className="ds-h2">O capital precisa ir para algum lugar</h2>
            <div className={s.aberturaTexto}>
              <p className="ds-lead">
                Com os juros altos, o investidor que entende do assunto não larga o imóvel: troca pelo
                imóvel certo. O alto padrão residencial no Brasil segue firme, com imóveis que vendem
                rápido, compradores que dependem pouco de crédito e preços que sobem acima da inflação
                onde falta terreno.
              </p>
              <p className="ds-lead">
                O litoral norte de Santa Catarina é uma dessas regiões, e Porto Belo é onde mais falta
                imóvel para a procura que existe.
              </p>
            </div>
          </div>

          <div className={s.desdobramentos}>
            {/* O litoral */}
            <div className={s.desdobramento}>
              <h2 className={`ds-h3 ${s.subtitulo}`}>De casa de veraneio a patrimônio</h2>
              <p className="ds-texto">
                O comprador do <Link href={BLOG.litoral} className="link-texto">litoral catarinense</Link> mudou. Famílias do Sul e do Centro-Oeste passaram a
                viver aqui o ano inteiro, não só na temporada. Têm renda mais alta, dependem menos de
                financiamento e fecham negócio com mais rapidez.
              </p>
              <p className="ds-texto">
                Esse litoral oferece o que nenhuma cidade grande tem: terra escassa de verdade. A cada
                ciclo sobra menos terreno na orla, e o preço acompanha. A escassez se reflete
                diretamente no valor do metro quadrado.
              </p>
            </div>

            {/* O corredor */}
            <div className={s.desdobramento}>
              <h2 className={`ds-h3 ${s.subtitulo}`}>O eixo que cresceu junto</h2>
              <p className="ds-texto">
                Em vinte anos, o litoral catarinense se transformou num <Link href={BLOG.portoBeloOuBC} className="link-texto">corredor contínuo de
                valorização</Link>, de Florianópolis ao norte. As cidades desse eixo, até Piçarras,
                amadurecem no mesmo padrão, com três a cinco anos de diferença entre uma e outra.
                Entender esse ritmo é saber em que ponto cada cidade está dentro do ciclo de valorização.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DOBRA 5 — A tríade */}
      <section className="ds-secao ds-secao--cinza">
        <div className="ds-container reveal">
          <div className="ds-topo">
            <h2 className="ds-h2">Três cidades, o mesmo movimento</h2>
          </div>
          <div className={s.grade3}>
            {triade.map((c) => (
              <article key={c.name} className={`ds-card ${s.cardPilha}`}>
                <p className={s.tag}>{c.tag}</p>
                <h3 className="ds-h3">{c.name}</h3>
                <p className="ds-texto">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DOBRA 6 — Porto Belo, por que agora, os números e a foto */}
      <section className="ds-secao">
        <div className="ds-container reveal">
          <div className="ds-topo">
            <h2 className="ds-h2">O ponto de inflexão</h2>
            <p className="ds-lead">
              Porto Belo reúne hoje os três fatores que definem o atual estágio do ciclo de valorização.
            </p>
          </div>

          <ol className="ds-colunas" style={{ ['--cols' as string]: 3 }}>
            {porqueAgora.map((p, i) => (
              <li key={p.title} className="ds-coluna">
                <span className={`ds-icone ${s.indice}`} aria-hidden>
                  0{i + 1}
                </span>
                <h3 className="ds-h3">{p.title}</h3>
                <p className="ds-texto">{p.text}</p>
              </li>
            ))}
          </ol>

          <div className={`${s.grade4} ${s.dados}`}>
            {dados.map((d) => (
              <div key={d.label} className={`ds-card ${s.dado}`}>
                <div className={s.dadoValor}>
                  {d.kind === 'donut' ? (
                    <Donut pct={d.pct} center={d.center} label={d.label} />
                  ) : (
                    <p className="ds-numero" style={{ margin: 0 }}>
                      {d.value}
                    </p>
                  )}
                </div>
                <p className="ds-texto" style={{ color: 'var(--ds-tinta)' }}>
                  {d.label}
                </p>
                <p className={`ds-meta ${s.dadoFonte}`}>Fonte: {d.fonte}</p>
              </div>
            ))}
          </div>

          {/* DOBRA 7 — Porto Belo em imagem. next/image em vez de
              background-image: o arquivo original tem 5464x3640 e 14 MB, e pelo
              otimizador ele chega redimensionado, em webp e com o blur do
              import estático enquanto carrega. */}
          <div className={s.foto}>
            <Image
              src={footerImg}
              alt="Vista do litoral de Porto Belo, na Costa Esmeralda"
              fill
              sizes="(min-width: 1344px) 1280px, 100vw"
              placeholder="blur"
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* DOBRA 8 — Megaprojetos */}
      <section className="ds-secao ds-secao--cinza">
        <div className="ds-container reveal">
          <div className="ds-topo">
            <h2 className="ds-h2">A infraestrutura que sustenta o próximo ciclo</h2>
            <p className="ds-lead">
              A valorização tem motivo. A região reúne um número fora do comum de obras públicas e
              privadas, do píer que vai abrigar a única Hard Rock do mundo sobre a água ao
              alargamento da faixa de areia de Itapema. É o que sustenta o crescimento dos próximos anos.
            </p>
          </div>

          <div className={s.grade2}>
            {megaDestaque.map((m) => (
              <article key={m.tag} className={`ds-card ${s.destaque}`}>
                <p className={s.tag}>{m.tag}</p>
                <h3 className={`ds-h3 ${s.destaqueTitulo}`}>{m.title}</h3>
                <p className="ds-texto">{m.text}</p>
                <ul className={s.stats}>
                  {m.stats.map((st) => (
                    <li key={st.l} className={s.stat}>
                      <p className={s.statValor}>{st.v}</p>
                      <p className={`ds-meta ${s.statRotulo}`}>{st.l}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className={`${s.grade4} ${s.outros}`}>
            {megaOutros.map((m) => (
              <article key={m.title} className={`ds-card ${s.cardPilha}`}>
                <h3 className="ds-h3">{m.title}</h3>
                <p className="ds-texto">{m.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DOBRA 9 — Valorização comparada */}
      <section className="ds-secao">
        <div className={`ds-container reveal ${s.comparativo}`}>
          <div>
            <h2 className="ds-h2">Quem entendeu o litoral em 2018 não precisou de mais nada</h2>
            <p className="ds-lead" style={{ marginTop: 20 }}>
              Em cinco anos, Porto Belo valorizou mais de 300%, quase quatro vezes mais que a
              poupança e o dólar e bem acima do Ibovespa no mesmo período. A cidade repete o caminho
              de Itapema, com boa parte do ciclo de valorização ainda à frente.
            </p>

            <div className={`ds-card ${s.retorno}`}>
              <p className="ds-numero" style={{ margin: 0 }}>
                19,1%<small>a.a.</small>
              </p>
              <p className="ds-texto" style={{ color: 'var(--ds-tinta)' }}>
                retorno médio do imóvel no Brasil, acima da Selic de 14,25%, somando 6,2% de
                aluguel e 12,9% de valorização real.
              </p>
              <p className="ds-meta" style={{ margin: 0 }}>
                Fonte: FGV-IBRE / QuintoAndar · via Estadão
              </p>
            </div>
          </div>

          <figure className={`ds-card ${s.grafico}`} style={{ margin: 0 }}>
            <figcaption className="ds-eyebrow" style={{ margin: 0 }}>
              Valorização acumulada · 2018–2023
            </figcaption>
            <div>
              <ul className={s.linhas}>
                {valorizacao.map((v) => (
                  <li key={v.label} className={`${s.linha} ${v.destaque ? s.linhaDestaque : ''}`}>
                    <span className={s.linhaRotulo}>{v.label}</span>
                    <span className={s.trilho} aria-hidden>
                      <span className={s.barra} style={{ width: `${(v.pct / 300) * 100}%` }} />
                    </span>
                    <span className={s.linhaValor}>+{v.pct}%</span>
                  </li>
                ))}
              </ul>
              <div className={s.eixo} aria-hidden>
                <span />
                <span className={s.eixoMarcas}>
                  <span style={{ left: '0%' }}>0%</span>
                  <span style={{ left: '33.333%' }}>100%</span>
                  <span style={{ left: '66.667%' }}>200%</span>
                  <span style={{ left: '100%' }}>300%</span>
                </span>
                <span />
              </div>
            </div>
            <p className="ds-meta" style={{ margin: 0 }}>
              Fonte: FipeZAP · rendimento acumulado em 5 anos
            </p>
          </figure>
        </div>
      </section>

      {/* DOBRA 10 — Celebridades. A foto entra como background do círculo; as
          iniciais aparecem se a foto faltar. */}
      <section className="ds-secao ds-secao--cinza">
        <div className="ds-container reveal">
          <div className="ds-topo">
            <h2 className="ds-h2" style={{ maxWidth: '22ch' }}>
              Grandes nomes do esporte e da música já compraram imóveis aqui em Porto Belo.
            </h2>
          </div>

          <div className={s.celebridades}>
            {celebridades.map((c) => (
              <div key={c.nome} className={`ds-card ${s.pessoa}`}>
                <div
                  aria-hidden
                  className={s.avatar}
                  style={c.foto ? { backgroundImage: `url('${c.foto}')` } : undefined}
                >
                  {!c.foto && c.iniciais}
                </div>
                <h3 className={`ds-h3 ${s.pessoaNome}`}>{c.nome}</h3>
                <p className="ds-meta" style={{ margin: 0 }}>
                  {c.area}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perguntas frequentes: o mesmo bloco .ds-faq do /ari. */}
      <section className="ds-secao" id="faq">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
        <div className="ds-container reveal ds-faq">
          <div>
            <h2 className="ds-h2">Perguntas sobre investir em Porto Belo</h2>
          </div>

          <AriFaq items={faqs} />
        </div>
      </section>

      {/* DOBRA 11 — CTA, a única faixa navy da página, recuada das bordas e
          com o raio grande dos cards. */}
      <section className="ds-secao ds-secao--curta">
        <div className="ds-container reveal">
          <div className={s.faixa}>
            <h2 className={`ds-h2 ${s.faixaTitulo}`}>O mercado está claro. Candidate-se para investir.</h2>
            <p className={`ds-lead ${s.faixaTexto}`}>
              O <Link href="/ari" className="link-texto">ARI</Link> é o caminho para investir no litoral catarinense com proteção do capital e retorno
              garantido em contrato.
            </p>
            <div className={s.faixaAcoes}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-pill ds-pill--branco"
              >
                Solicitar qualificação <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
