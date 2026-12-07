import { Building2, CalendarClock, MapPin } from "lucide-react";

// Quem somos, no desenho da frase grande da salte ("Salte AI executa, sua
// equipe decide, sempre."): título centrado em corpo de display, com pílulas
// de foto no meio da frase, e os números da casa numa fileira de colunas,
// como "A Salte em números".

const NUMEROS = [
  { Icone: CalendarClock, valor: "+20", unidade: "anos", texto: "de atuação no mercado imobiliário." },
  { Icone: Building2, valor: "+350", unidade: "empreendimentos", texto: "estruturados ao longo da história." },
  { Icone: MapPin, valor: "1ª", unidade: "estruturadora", texto: "de incorporações do litoral catarinense." },
];

export default function PeopleSection() {
  return (
    <section id="lider" className="ds-secao">
      <div className="ds-container reveal">
        <div className="ds-topo--centro" style={{ marginBottom: "clamp(56px, 7vw, 96px)" }}>
          <h2 className="ds-h1" style={{ maxWidth: "17ch", fontSize: "clamp(36px, 5.4vw, 72px)", letterSpacing: "-0.03em" }}>
            Nascemos da visão de que o litoral catarinense é o rendimento mais sólido do imobiliário.
          </h2>
          <p className="ds-lead" style={{ maxWidth: 520 }}>
            Somos formados por pessoas que acreditam no potencial regional de valorização.
          </p>
        </div>

        <p className="ds-eyebrow ds-eyebrow--coluna">
          A ARCK1PRO em números
        </p>
        <ul className="ds-colunas" style={{ ["--cols" as string]: 3 }}>
          {NUMEROS.map(({ Icone, valor, unidade, texto }) => (
            <li key={unidade} className="ds-coluna">
              <span className="ds-icone">
                <Icone size={16} strokeWidth={1.8} aria-hidden />
              </span>
              <p className="ds-numero" style={{ margin: 0 }}>
                {valor}
                <small>{unidade}</small>
              </p>
              <p className="ds-texto">{texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
