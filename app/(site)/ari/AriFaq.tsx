import s from './ari.module.css'

type FaqItem = { q: string; a: string }

// Lista de perguntas no .ds-faq do kit: <details> nativo, com a primeira
// pergunta aberta, como antes. O name agrupa os itens num acordeão exclusivo
// (abrir um fecha o outro), o mesmo comportamento do componente anterior.
export default function AriFaq({ items }: { items: FaqItem[] }) {
  return (
    <div className="ds-faq__lista">
      {items.map((item, i) => (
        <details key={item.q} className="ds-faq__item" name="ari-faq" open={i === 0}>
          <summary>{item.q}</summary>
          <div className="ds-faq__resposta">
            <p className={`ds-texto ${s.faqResposta}`}>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  )
}
