"use client";

import { useSyncExternalStore } from "react";
import { estadoDaLive, partes } from "./proximaLive";
import s from "./superlive.module.css";

// Um relógio por página: todos os contadores assinam o mesmo intervalo.
let agora = 0;
const ouvintes = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

function assinar(cb: () => void) {
  ouvintes.add(cb);
  if (!timer) {
    agora = Date.now();
    timer = setInterval(() => {
      agora = Date.now();
      ouvintes.forEach((o) => o());
    }, 1000);
  }
  return () => {
    ouvintes.delete(cb);
    if (!ouvintes.size && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

const lerAgora = () => agora || Date.now();
// No servidor (e na primeira pintura) o contador sai com traços, na mesma
// largura dos números: nada pula quando o relógio do aparelho assume.
const lerServidor = () => 0;

const dois = (n: number) => String(n).padStart(2, "0");

export default function Contador({ variante = "barra" }: { variante?: "barra" | "grande" }) {
  const t = useSyncExternalStore(assinar, lerAgora, lerServidor);
  const estado = t ? estadoDaLive(t) : null;

  if (estado?.aoVivo) {
    return (
      <span className={variante === "grande" ? s.contadorGrandeAoVivo : s.contadorAoVivo}>
        <span className={s.pulso} aria-hidden /> Estamos ao vivo agora
      </span>
    );
  }

  const p = estado ? partes(estado.faltaMs) : null;
  const blocos: [string, string][] = [
    [p ? dois(p.dias) : "--", "dias"],
    [p ? dois(p.horas) : "--", "horas"],
    [p ? dois(p.minutos) : "--", "min"],
    [p ? dois(p.segundos) : "--", "seg"],
  ];

  const rotulo = p
    ? `Faltam ${p.dias} dias, ${p.horas} horas e ${p.minutos} minutos para a live`
    : "Contagem para a próxima live";

  return (
    <span
      className={variante === "grande" ? s.contadorGrande : s.contador}
      role="timer"
      aria-label={rotulo}
    >
      {blocos.map(([valor, nome]) => (
        <span key={nome} className={s.contadorBloco} aria-hidden>
          <span className={s.contadorValor}>{valor}</span>
          <span className={s.contadorNome}>{nome}</span>
        </span>
      ))}
    </span>
  );
}
