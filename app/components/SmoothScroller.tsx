"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroller() {
  useEffect(() => {
    // Com movimento reduzido no sistema, a rolagem fica a nativa do navegador.
    // O Lenis estica cada giro da roda por 1,8s de inércia, que é justamente o
    // tipo de movimento que essa preferência pede para cortar.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      // toque nativo no mobile: syncTouch:true sequestra o touch e quebra cliques/taps
      syncTouch: false,
      wheelMultiplier: 1,
    });

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return null;
}
