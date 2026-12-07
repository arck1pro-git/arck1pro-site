'use client'

import { useState } from 'react'
import s from './ari.module.css'

// Taxas, faixas e formatação vivem em lib/ari-taxas: o simulador do /simulador
// usa os mesmos números, e duas tabelas separadas acabariam divergindo.
import {
  MIN,
  MAX,
  STEP,
  PRAZOS,
  taxaPara,
  brl2,
  brl0,
  pct,
  taxaPct,
  type Forma,
  type Prazo,
} from '@/lib/ari-taxas'

// No desenho da salte: controles num card claro (rótulos em caixa normal,
// controle segmentado em pílula, slider com trilha fina) e o resultado num
// card navy ao lado, o único bloco escuro da dobra.
//
// Valores iniciais configuráveis para as páginas de guia abrirem o simulador
// no cenário que elas discutem (ex.: R$ 100 mil com retorno mensal). Sem
// props, o comportamento é o de sempre no /ari.
export default function AriSimulador({
  capitalInicial = 50_000,
  prazoInicial = 36,
  formaInicial = 'final',
}: {
  capitalInicial?: number
  prazoInicial?: Prazo
  formaInicial?: Forma
} = {}) {
  const [capital, setCapital] = useState(capitalInicial)
  const [prazo, setPrazo] = useState<Prazo>(prazoInicial)
  const [forma, setForma] = useState<Forma>(formaInicial)

  const taxa = taxaPara(forma, prazo, capital)
  const retornoTotal = capital * taxa * prazo
  const rendaMensal = capital * taxa
  const total = capital + retornoTotal
  const ganho = taxa * prazo * 100

  return (
    <div className={s.sim}>
      {/* Controles */}
      <div className={`ds-card ${s.simCtrl}`}>
        {/* Capital */}
        <div>
          <p className={s.simRotulo}>
            Capital a investir
          </p>
          <p className={s.simNum}>
            {brl2(capital)}
          </p>
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={STEP}
            value={capital}
            onChange={(e) => setCapital(Number(e.target.value))}
            aria-label="Capital a investir"
            className={s.range}
            style={{
              // A parcela já percorrida da trilha, lida pelo CSS para pintar o
              // trecho preenchido. Sem isto o preenchimento dependeria do
              // accent-color, que cada browser desenha de um jeito.
              ['--pos' as string]: `${((capital - MIN) / (MAX - MIN)) * 100}%`,
            } as React.CSSProperties}
          />
          <div className={s.simMarcas}>
            {['R$ 50k', 'R$ 500k', 'R$ 1M'].map((m) => (
              <span key={m} className="ds-meta">
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* Prazo */}
        <div role="group" aria-label="Prazo">
          <p className={s.simRotulo} aria-hidden>
            Prazo
          </p>
          <div className={s.seg}>
            {PRAZOS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPrazo(p)}
                aria-pressed={prazo === p}
                className={s.segBtn}
              >
                {p} meses
              </button>
            ))}
          </div>
        </div>

        {/* Forma de retorno */}
        <div role="group" aria-label="Forma de retorno">
          <p className={s.simRotulo} aria-hidden>
            Forma de retorno
          </p>
          <div className={s.seg}>
            <button
              type="button"
              onClick={() => setForma('mensal')}
              aria-pressed={forma === 'mensal'}
              className={s.segBtn}
            >
              Mensal
            </button>
            <button
              type="button"
              onClick={() => setForma('final')}
              aria-pressed={forma === 'final'}
              className={s.segBtn}
            >
              Final
            </button>
          </div>
          <p className={`ds-meta ${s.simNota}`}>
            {forma === 'final'
              ? 'Capital e rendimento pagos integralmente no vencimento.'
              : 'Rendimento pago todo mês; o capital é devolvido no vencimento.'}
          </p>
        </div>
      </div>

      {/* Resultado */}
      <div className={s.simOut}>
        <div className={`${s.simLinha} ${s.simTaxa}`}>
          <span>Taxa aplicada</span>
          <strong>{taxaPct(taxa)} a.m.</strong>
        </div>

        <div className={s.simDestaque}>
          <p className={s.simDestaqueRotulo}>
            {forma === 'final' ? 'Você recebe no vencimento' : 'Você recebe por mês'}
          </p>
          <p className={s.simNum}>
            {forma === 'final' ? brl0(total) : brl0(rendaMensal)}
          </p>
          <p className={s.simIsento}>isento de Imposto de Renda</p>
        </div>

        <ul className={s.simLista}>
          {[
            ['Retorno total no período', brl0(retornoTotal)],
            ['Capital + retorno', brl0(total)],
            ['Ganho sobre o capital', `+${pct(ganho)}`],
          ].map(([k, v]) => (
            <li key={k} className={s.simLinha}>
              <span>{k}</span>
              <strong>{v}</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
