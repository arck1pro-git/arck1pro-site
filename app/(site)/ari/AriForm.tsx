'use client'

import { useState } from 'react'
import { LEADS_WEBHOOK_URL } from '@/lib/webhook'
import { ArrowUpRight } from "lucide-react";
import s from './ari.module.css'

const capitalOptions = [
  'R$ 50 mil a R$ 100 mil',
  'R$ 100 mil a R$ 300 mil',
  'R$ 300 mil a R$ 500 mil',
  'R$ 500 mil a R$ 1 milhão',
  'Acima de R$ 1 milhão',
]

const modalidadeOptions = [
  'Imóveis',
  'Renda fixa',
  'Fundos imobiliários',
  'Não invisto atualmente',
]

export default function AriForm() {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    capital: '',
    modalidade: '',
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (sending) return
    setSending(true)

    const url = new URL(LEADS_WEBHOOK_URL)
    url.searchParams.set('tipo', 'investidor')
    url.searchParams.set('nome', form.name)
    url.searchParams.set('email', form.email)
    url.searchParams.set('whatsapp', form.phone)
    url.searchParams.set('valor', form.capital)
    url.searchParams.set('investe', form.modalidade)
    // Obrigatórios no webhook, mas não coletados neste form: enviados vazios.
    url.searchParams.set('estado', '')
    url.searchParams.set('cidade', '')

    try {
      await fetch(url.toString(), { method: 'POST', mode: 'no-cors' })
    } catch {
      // Não bloqueia a confirmação por falha de rede/CORS.
    }

    setSending(false)
    setSent(true)
  }

  if (sent) {
    return (
      <div className={`ds-card ${s.enviado}`}>
        <p className="ds-h3">Recebemos sua candidatura.</p>
        <p className="ds-texto">
          Nossa equipe de estruturação avalia o seu perfil e retoma o contato com os próximos passos.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
      className={`ds-card ${s.form}`}
    >
      <label className={s.srOnly} htmlFor="ari-form-nome">Nome completo</label>
      <input
        id="ari-form-nome"
        type="text"
        required
        placeholder="Nome completo"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className={s.campo}
      />
      <div className={s.formDupla}>
        <div>
          <label className={s.srOnly} htmlFor="ari-form-telefone">Telefone / WhatsApp</label>
          <input
            id="ari-form-telefone"
            type="tel"
            required
            placeholder="Telefone / WhatsApp"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={s.campo}
          />
        </div>
        <div>
          <label className={s.srOnly} htmlFor="ari-form-email">E-mail</label>
          <input
            id="ari-form-email"
            type="email"
            required
            placeholder="E-mail"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={s.campo}
          />
        </div>
      </div>
      <label className={s.srOnly} htmlFor="ari-form-capital">Capital disponível para investimento</label>
      <select
        id="ari-form-capital"
        required
        value={form.capital}
        onChange={(e) => setForm({ ...form, capital: e.target.value })}
        className={`${s.campo} ${form.capital ? '' : s.campoVazio}`}
      >
        <option value="" disabled>
          Capital disponível para investimento
        </option>
        {capitalOptions.map((opt) => (
          <option key={opt} value={opt} style={{ color: 'var(--ds-tinta)' }}>
            {opt}
          </option>
        ))}
      </select>
      <label className={s.srOnly} htmlFor="ari-form-modalidade">Já investe em alguma modalidade?</label>
      <select
        id="ari-form-modalidade"
        required
        value={form.modalidade}
        onChange={(e) => setForm({ ...form, modalidade: e.target.value })}
        className={`${s.campo} ${form.modalidade ? '' : s.campoVazio}`}
      >
        <option value="" disabled>
          Já investe em alguma modalidade?
        </option>
        {modalidadeOptions.map((opt) => (
          <option key={opt} value={opt} style={{ color: 'var(--ds-tinta)' }}>
            {opt}
          </option>
        ))}
      </select>
      <button type="submit" className={`ds-pill ${s.formEnviar}`} disabled={sending}>
        Solicitar qualificação <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
      </button>
    </form>
  )
}
