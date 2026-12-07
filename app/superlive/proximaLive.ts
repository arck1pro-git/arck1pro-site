// A SUPER LIVE ARI acontece na segunda-feira, às 19h de Brasília; o contador
// sempre aponta para a próxima.
//
// Brasília está em UTC-3 o ano todo (o horário de verão acabou em 2019), então
// 19h lá são 22h UTC. A conta é feita em UTC para não depender do fuso do
// aparelho de quem abre a página.

const FUSO_BRASILIA_MS = 3 * 60 * 60 * 1000
const DURACAO_LIVE_MS = 2 * 60 * 60 * 1000
const SEGUNDA = 1
const HORA_UTC = 22

export type EstadoLive =
  | { aoVivo: true; inicio: number }
  | { aoVivo: false; inicio: number; faltaMs: number }

export function estadoDaLive(agora: number): EstadoLive {
  const brasilia = new Date(agora - FUSO_BRASILIA_MS)
  const dias = (SEGUNDA - brasilia.getUTCDay() + 7) % 7
  let inicio = Date.UTC(
    brasilia.getUTCFullYear(),
    brasilia.getUTCMonth(),
    brasilia.getUTCDate() + dias,
    HORA_UTC,
  )
  // Segunda depois que a live acabou: a próxima é na outra semana.
  if (agora >= inicio + DURACAO_LIVE_MS) inicio += 7 * 24 * 60 * 60 * 1000
  if (agora >= inicio) return { aoVivo: true, inicio }
  return { aoVivo: false, inicio, faltaMs: inicio - agora }
}

export function partes(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return {
    dias: Math.floor(s / 86400),
    horas: Math.floor((s % 86400) / 3600),
    minutos: Math.floor((s % 3600) / 60),
    segundos: s % 60,
  }
}
