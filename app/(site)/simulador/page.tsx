import type { Metadata } from 'next'
import { OG_IMAGE } from '@/lib/site'
import RouteHero from '@/app/components/RouteHero'
import SimuladorTabela from './SimuladorTabela'
import s from './simulador.module.css'

export const metadata: Metadata = {
  // Sem a marca: o template do layout já acrescenta " · ARCK1PRO".
  title: 'Simulador do ARI',
  description:
    'Simule o retorno do Ativo de Renda Imobiliária da ARCK1PRO por capital, prazo e forma de recebimento. Rendimento isento de Imposto de Renda.',
  alternates: { canonical: '/simulador' },
  // Sem este bloco o /simulador herdava o OpenGraph da home: o link mandado
  // no WhatsApp aparecia como "Hub de Estruturação Imobiliária". Mesmo
  // formato do /ari: declarar openGraph substitui o bloco inteiro do layout,
  // por isso imagem, locale e siteName vão repetidos aqui.
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'ARCK1PRO',
    url: '/simulador',
    title: 'Simulador do ARI · ARCK1PRO',
    description:
      'Simule o retorno do ARI por capital, prazo e forma de recebimento. Rendimento isento de Imposto de Renda.',
    images: [OG_IMAGE],
  },
}

// Página de uma coisa só: o simulador, sem as dobras de explicação que o /ari
// tem em volta dele. É uma variante do componente, e não o mesmo: aqui o prazo
// sai dos controles e os três aparecem juntos numa tabela. Serve para mandar o
// link direto a quem já entendeu o produto e só quer ver número.
//
// A hero é a mesma das demais rotas. Ela ocupa a primeira dobra inteira, então
// o simulador nasce abaixo dela — quem chegar pelo link precisa de uma rolagem
// para ver o campo. Em compensação o topo é escuro, que é o que o header pede:
// ele é creme nos dois estados e só ganha fundo depois de 24px de rolagem.
export default function SimuladorPage() {
  return (
    <main className={s.main}>
      <RouteHero escala="grande" titulo={<>Simule o seu retorno</>} />

      {/* Bem mais estreito que o contêiner de 1280px: o conteúdo é um campo,
          um par de botões e uma tabela de cinco colunas. */}
      <section className="ds-secao">
        <div className="reveal">
          <SimuladorTabela />
        </div>
      </section>
    </main>
  )
}
