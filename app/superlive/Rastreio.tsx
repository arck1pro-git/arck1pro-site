"use client";

import { useEffect } from "react";
import { carregarPixelMeta, rastrear } from "@/lib/rastreio";

// Carrega o Meta Pixel e dispara o page_view uma vez, quando a landing abre.
export default function Rastreio() {
  useEffect(() => {
    carregarPixelMeta();
    rastrear({ nome: "page_view", pagina: window.location.pathname });
  }, []);
  return null;
}
