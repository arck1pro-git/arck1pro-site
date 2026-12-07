"use client";

// Etapas do processo: as cinco fases da incorporação numa seção só. Na
// esquerda, a lista das etapas; na direita, o texto da que está ativa. A etapa
// ativa avança sozinha a cada 10s, com a barra da etapa enchendo no tempo; um
// clique escolhe a etapa e recomeça a contagem dali. Com o mouse ou o foco
// dentro da seção a troca para, para quem está lendo não perder o texto.
//
// Substituiu as cinco dobras, uma por etapa, que alternavam escuro e claro.

import { useEffect, useState } from "react";
import s from "./etapas.module.css";

const INTERVALO_MS = 10_000;

const etapas = [
  {
    title: "Desenvolvimento de Projeto",
    body: "Aquisição do terreno, diligências jurídicas da área e viabilidades técnicas do projeto com os órgãos públicos, inclusive ambientais. Desenvolvimento de todo o projeto em tecnologia BIM. Todo o projeto é desenvolvido para um público específico, com tipologias de plantas orientadas à eficiência de capital e maior retorno do investidor em todas as fases. Cada metro quadrado é projetado para maximizar VGV e reduzir o tempo de venda. Além de contar com sustentabilidade integrada e certificada e tecnologia IA Smart Building.",
  },
  {
    title: "Captação de Recursos",
    body: "Após o desenvolvimento e validação de todo o projeto, com critérios extremamente rígidos, entra a estrutura própria de captação via ARI – Ativo de Renda Imobiliária. Aqui é onde o investidor entra. Captamos no máximo 5% do valor do VGV para a estruturação de todo o projeto. Esse valor normalmente é captado com grupos de 8 a 17 investidores qualificados, criteriosamente selecionados para participar do desenvolvimento do projeto e do sucesso da incorporação.",
    destaque: true,
  },
  {
    title: "Incorporação",
    body: "Nesse momento finalizamos todo o processo legal de aprovar e registrar a construção de um empreendimento, para então obter o R.I. (Registro da Incorporação), que nos permite vender as unidades antes ou durante as obras de forma totalmente legal e com segurança aos compradores e investidores.",
  },
  {
    title: "Lançamento Imobiliário",
    body: "Aqui é onde toda a nossa equipe comercial, devidamente treinada, capacita e orienta mais de 10.000 corretores, no Brasil e no exterior, para a venda do empreendimento. As unidades disponíveis esgotam-se em poucos meses. Com a venda do empreendimento, fechamos o ciclo ARI, onde o capital retorna aos investidores, encerrando a operação de incorporação imobiliária.",
  },
  {
    title: "Construção do Empreendimento",
    body: "Para concretizar todo o processo, entramos na fase de construção do empreendimento com a execução física do projeto. Através da captação com a venda e parceria com fundos imobiliários, garantimos o capital necessário para que a obra avance com rapidez. Essa fase exige seguir normas técnicas rigorosas e a execução de etapas interdependentes, que garantem a segurança, a qualidade estrutural e a entrega do imóvel no prazo.",
  },
];


export default function EtapasSecoes() {
  const [ativa, setAtiva] = useState(0);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    if (pausado) return;
    const id = setTimeout(() => setAtiva((a) => (a + 1) % etapas.length), INTERVALO_MS);
    return () => clearTimeout(id);
  }, [ativa, pausado]);

  const etapa = etapas[ativa];

  return (
    <section
      // id="pilares" mantido para os links antigos para #pilares.
      id="pilares"
      className={`ds-secao ${s.secao}`}
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPausado(false);
      }}
      style={{ ["--intervalo" as string]: `${INTERVALO_MS}ms` }}
    >
      <div className="ds-container reveal">
        <div className="ds-topo">
          <h2 className="ds-h2">Do terreno ao lançamento, em cinco etapas</h2>
          <p className="ds-lead">
            Cada projeto passa pelas mesmas etapas, com critérios rígidos em todas. Veja onde o investidor entra.
          </p>
        </div>
        <div className={s.grid}>
        <div>
          <ol className={s.lista} role="tablist" aria-label="Etapas do processo" aria-orientation="vertical">
            {etapas.map((e, i) => {
              const sel = i === ativa;
              return (
                <li key={e.title} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    id={`etapa-aba-${i}`}
                    aria-selected={sel}
                    aria-controls="etapa-painel"
                    tabIndex={sel ? 0 : -1}
                    className={`${s.item} ${sel ? s.itemAtivo : ""}`}
                    onClick={() => setAtiva(i)}
                    onKeyDown={(ev) => {
                      if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") return;
                      ev.preventDefault();
                      const n = (i + (ev.key === "ArrowDown" ? 1 : -1) + etapas.length) % etapas.length;
                      setAtiva(n);
                      document.getElementById(`etapa-aba-${n}`)?.focus();
                    }}
                  >
                    {/* Trilho no desenho da linha do tempo da salte.app: o nó de
                        cada etapa, o fio até a próxima e o brilho atrás da ativa.
                        O fio da ativa enche nos 10s; o das já vistas fica cheio. */}
                    <span aria-hidden className={s.trilho}>
                      {sel && <span className={s.brilho} />}
                      {i < etapas.length - 1 && (
                        <span className={s.fio}>
                          {i < ativa && <span className={s.fioCheio} />}
                          {sel && (
                            <span
                              key={ativa}
                              className={`${s.fioCheio} ${s.fioEnchendo} ${pausado ? s.pausado : ""}`}
                            />
                          )}
                        </span>
                      )}
                      <span
                        className={`${s.no} ${i <= ativa ? s.noFeito : ""} ${i === etapas.length - 1 ? s.noFim : ""}`}
                      />
                    </span>
                    <span className={s.textoItem}>
                      <span className={s.nome}>{e.title}</span>
                      <span className={s.sub}>Etapa {i + 1}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div
          id="etapa-painel"
          role="tabpanel"
          aria-labelledby={`etapa-aba-${ativa}`}
          className={`ds-card ${s.painel}`}
        >
          <div key={ativa} className={s.painelConteudo}>
            <h2 className={s.titulo}>{etapa.title}</h2>
            {etapa.destaque && <span className={s.selo}>Onde o investidor entra</span>}
            <p className={s.texto}>{etapa.body}</p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
