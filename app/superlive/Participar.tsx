"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Inscricao from "./Inscricao";
import s from "./superlive.module.css";

// Botão "Quero participar": abre o pop-up com o formulário de inscrição.
// O pop-up vai direto para o <body> (portal): assim nenhuma seção com
// isolation/transform prende o z-index dele, e ele fica acima de tudo.
export default function Participar({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const fechaComEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    window.addEventListener("keydown", fechaComEsc);
    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener("keydown", fechaComEsc);
    };
  }, [aberto]);

  return (
    <>
      <button type="button" className={className} onClick={() => setAberto(true)}>
        {children}
      </button>

      {aberto &&
        createPortal(
        <div className={s.modalFundo} onClick={() => setAberto(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-inscricao-titulo"
            className={s.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={s.modalFechar}
              onClick={() => setAberto(false)}
              aria-label="Fechar"
            >
              ×
            </button>
            <p id="modal-inscricao-titulo" className={s.formTitulo}>
              Quero participar
            </p>
            <Inscricao />
          </div>
        </div>,
          document.body,
        )}
    </>
  );
}
