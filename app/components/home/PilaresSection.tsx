import Image from "next/image";
import { Leaf, MapPin, ShieldCheck, Users } from "lucide-react";
import obraImg from "../../../public/obra.png";
import bimImg from "../../../public/pilar1.webp";

// O método, no desenho da seção "Salte AI trabalhando em toda a clínica":
// título à esquerda e apoio à direita, dois cards de foto lado a lado e uma
// fileira de quatro colunas separadas por linhas finas. Fundo cinza-claro,
// para a dobra se separar da hero e da seção branca das etapas.

const DIFERENCIAIS = [
  {
    Icone: ShieldCheck,
    titulo: "Lastro físico",
    texto: "O capital fica ligado a unidades de um empreendimento real, registrado em cartório.",
  },
  {
    Icone: Users,
    titulo: "Grupo restrito",
    texto: "Cada projeto é captado com poucos investidores qualificados, selecionados com critério.",
  },
  {
    Icone: MapPin,
    titulo: "Litoral catarinense",
    texto: "Empreendimentos em Porto Belo, numa das regiões de maior valorização do litoral de SC.",
  },
  {
    Icone: Leaf,
    titulo: "Sustentabilidade",
    texto: "Sustentabilidade integrada e certificada, com tecnologia IA Smart Building.",
  },
];

export default function PilaresSection() {
  return (
    <section id="metodo" className="ds-secao ds-secao--cinza">
      <div className="ds-container reveal">
        <div className="ds-topo">
          <h2 className="ds-h2">
            A incorporação é a fase de maior rendimento do imobiliário
          </h2>
          <p className="ds-lead">
            Desenvolvemos empreendimentos únicos com tecnologia e sustentabilidade e conectamos investidores
            qualificados, criteriosamente selecionados, para se tornarem sócios do projeto.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <article className="ds-card ds-card--midia">
            <div className="ds-card__img" style={{ aspectRatio: "16 / 9" }}>
              <Image
                src={obraImg}
                alt="Engenheiro analisando a planta do projeto em frente à estrutura de um empreendimento"
                fill
                sizes="(min-width: 1024px) 740px, 100vw"
                placeholder="blur"
                style={{ objectPosition: "62% 20%" }}
              />
            </div>
            <div className="ds-card__corpo">
              <h3 className="ds-h3">Transparência em cada etapa</h3>
              <p className="ds-texto">
                Você participa dos bastidores da multiplicação de patrimônio, na etapa mais lucrativa do mercado
                imobiliário, e acompanha o projeto do começo ao fim.
              </p>
            </div>
          </article>

          <article className="ds-card ds-card--midia">
            <div className="ds-card__img" style={{ aspectRatio: "4 / 3" }}>
              <Image
                src={bimImg}
                alt="Modelo digital de um edifício em BIM projetado sobre o terreno"
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                placeholder="blur"
              />
            </div>
            <div className="ds-card__corpo">
              <h3 className="ds-h3">Poucos sabem como acessá-la</h3>
              <p className="ds-texto">
                A ARCK1PRO abre essa fase para um grupo restrito de investidores, com estrutura própria de captação.
              </p>
            </div>
          </article>
        </div>

        <ul className="ds-colunas mt-6" style={{ ["--cols" as string]: 4 }}>
          {DIFERENCIAIS.map(({ Icone, titulo, texto }) => (
            <li key={titulo} className="ds-coluna">
              <span className="ds-icone">
                <Icone size={16} strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="ds-h3">{titulo}</h3>
              <p className="ds-texto">{texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
