'use client'

import { useState } from 'react'
import {
  MIN,
  MAX,
  STEP,
  PRAZOS,
  resultado,
  brl0,
  brl2,
  pct,
  taxaPct,
  type Forma,
} from '@/lib/ari-taxas'
import s from './simulador.module.css'

// Variante do simulador para a rota /simulador.
//
// O do /ari escolhe capital, prazo e forma e mostra um resultado por vez. Aqui
// o prazo sai dos controles e vira linha de tabela: o visitante define o
// capital, escolhe como quer receber e compara os três prazos lado a lado, sem
// ter que clicar em cada um e guardar o número de cabeça.
//
// As taxas são as mesmas, lidas de lib/ari-taxas.
export default function SimuladorTabela() {
  const [capital, setCapital] = useState(50_000)
  const [forma, setForma] = useState<Forma>('final')

  const linhas = PRAZOS.map((prazo) => ({ prazo, ...resultado(forma, prazo, capital) }))

  // Opção escolhida em navy cheio, a outra em pílula clara.
  const opcaoCls = (active: boolean) =>
    active ? `ds-pill ${s.opcao} ${s.opcaoAtiva}` : `ds-pill ds-pill--claro ${s.opcao}`

  // Muda com a forma de recebimento: no mensal o número que interessa é quanto
  // cai por mês; no final, quanto sai na conta no vencimento.
  const colunaRecebe = forma === 'final' ? 'Você recebe no vencimento' : 'Você recebe por mês'

  return (
    <div className={s.container}>
      <div className={`ds-card ${s.controles}`}>
        <div>
          <p className={`ds-eyebrow ${s.rotulo}`} id="sim-capital">
            Capital a investir
          </p>
          <p className={s.valor} aria-live="polite">
            {brl2(capital)}
          </p>
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={STEP}
            value={capital}
            onChange={(e) => setCapital(Number(e.target.value))}
            aria-labelledby="sim-capital"
            aria-valuetext={brl0(capital)}
            className={s.range}
            style={
              {
                ['--pos' as string]: `${((capital - MIN) / (MAX - MIN)) * 100}%`,
              } as React.CSSProperties
            }
          />
          <div className={s.escala} aria-hidden>
            {['R$ 50k', 'R$ 500k', 'R$ 1M'].map((m) => (
              <span key={m} className="ds-meta">
                {m}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className={`ds-eyebrow ${s.rotulo}`} id="sim-forma">
            Forma de retorno
          </p>
          <div className={s.segmento} role="group" aria-labelledby="sim-forma">
            <button
              type="button"
              onClick={() => setForma('mensal')}
              aria-pressed={forma === 'mensal'}
              className={opcaoCls(forma === 'mensal')}
            >
              Mensal
            </button>
            <button
              type="button"
              onClick={() => setForma('final')}
              aria-pressed={forma === 'final'}
              className={opcaoCls(forma === 'final')}
            >
              Final
            </button>
          </div>
          <p className={`ds-texto ${s.nota}`}>
            {forma === 'final'
              ? 'Capital e rendimento pagos integralmente no vencimento.'
              : 'Rendimento pago todo mês; o capital é devolvido no vencimento.'}
          </p>
        </div>
      </div>

      {/* <th scope> nas duas direções; o card rola sozinho no telefone, onde
          cinco colunas de números não cabem em 375px. */}
      <div
        className={s.tabelaCard}
        tabIndex={0}
        role="region"
        aria-label="Retorno estimado por prazo"
      >
        <table className={s.tabela}>
          <caption className="sr-only">
            Retorno estimado por prazo para {brl0(capital)}, com recebimento{' '}
            {forma === 'final' ? 'no vencimento' : 'mensal'}
          </caption>
          <thead>
            <tr>
              <th scope="col">Prazo</th>
              <th scope="col" className={s.num}>Taxa</th>
              <th scope="col" className={s.num}>{colunaRecebe}</th>
              <th scope="col" className={s.num}>Retorno total</th>
              <th scope="col" className={s.num}>Ganho</th>
            </tr>
          </thead>
          <tbody>
            {linhas.map((l) => (
              <tr key={l.prazo}>
                <th scope="row">{l.prazo} meses</th>
                <td className={s.num}>{taxaPct(l.taxa)} a.m.</td>
                <td className={`${s.num} ${s.destaque}`}>
                  {brl0(forma === 'final' ? l.total : l.rendaMensal)}
                </td>
                <td className={s.num}>{brl0(l.retornoTotal)}</td>
                <td className={s.num}>+{pct(l.ganho)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className={`ds-meta ${s.isento}`}>Isento de Imposto de Renda</p>
    </div>
  )
}
