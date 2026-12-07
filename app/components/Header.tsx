"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contato";

const INSTAGRAM = "https://instagram.com/arck1pro";

// lucide-react 1.17 não exporta ícones de marca (não há Instagram), então os
// dois são desenhados inline. Traço, para casar com o resto do header.
function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Mesmo path usado no WhatsappFloat.
function WhatsappIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
    </svg>
  );
}

// O header fica só no topo da página, sobre a hero, e rola junto com ela: não
// acompanha a tela. Por isso é sempre o transparente, com o texto em creme.
// A faixa branca (`solido`) continua aqui para voltar fácil, se precisar.
const solido = false;

// As rotas internas agrupadas em dois índices. Cada grupo é um botão com seta
// no header; as rotas só aparecem ao abrir.
const navGrupos = [
  {
    label: "O Negócio",
    itens: [
      { label: "ARI", href: "/ari" },
      { label: "Porto Belo", href: "/portobelo" },
    ],
  },
  {
    label: "Sobre",
    itens: [
      { label: "Nossa História", href: "/sobre" },
      // A busca por reputação ("é confiável?", "golpe?", "riscos") já traz o
      // site na primeira posição. Com o item no menu, a página que responde a
      // isso recebe link de todas as rotas do site.
      { label: "Confiança", href: "/confianca" },
      { label: "Blog", href: "/blog" },
    ],
  },
];

// Superfície branca do dropdown do desktop e do painel mobile, no desenho dos
// menus da salte.app: branco quase opaco, borda fina e sombra suave. Era um
// vidro navy.
const superficieMenu: React.CSSProperties = {
  background: "rgba(255,255,255,0.97)",
  backdropFilter: "blur(20px) saturate(160%)",
  WebkitBackdropFilter: "blur(20px) saturate(160%)",
  boxShadow: "0 0 0 1px rgba(11,15,25,0.06), 0 16px 40px -8px rgba(11,15,25,0.25)",
};

export default function Header() {
  const [open, setOpen] = useState(false);
  // Qual grupo está aberto (pelo label). Um de cada vez, no desktop e no mobile.
  const [grupoAberto, setGrupoAberto] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Fecha o dropdown e o menu mobile ao clicar fora do header ou no Esc. Só
  // monta os listeners enquanto há algo aberto, para não escutar a página
  // inteira à toa. O menu mobile ficava de fora: só fechava pelo próprio botão.
  useEffect(() => {
    if (!grupoAberto && !open) return;

    const aoClicarFora = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setGrupoAberto(null);
        setOpen(false);
      }
    };
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setGrupoAberto(null);
      if (open) {
        setOpen(false);
        // Devolve o foco ao botão das três barras: o painel some e, sem isto,
        // o foco cairia no <body> e o Tab recomeçaria do topo da página.
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", aoClicarFora);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("mousedown", aoClicarFora);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [grupoAberto, open]);

  // Duas cores, como o header da AMAAN: creme sobre o vídeo da hero, enquanto o
  // header ainda é transparente, e navy quando ele vira a faixa branca, depois
  // de rolar.
  const corTexto = solido ? "var(--brand-navy)" : "var(--brand-cream)";

  // Separadores "|": brancos sobre o vídeo, navy translúcido na faixa branca.
  const estiloBarra: React.CSSProperties = {
    color: solido ? "rgba(0, 16, 49, 0.3)" : "#ffffff",
    fontSize: "var(--fs-12)",
    fontWeight: 400,
    userSelect: "none",
    transition: "color 450ms var(--ease-out)",
  };

  const bar: React.CSSProperties = {
    display: "block",
    width: 22,
    height: 2,
    borderRadius: 2,
    background: corTexto,
    transition:
      "transform var(--dur-2) var(--ease-out), opacity var(--dur-1) var(--ease-out), background var(--dur-2) var(--ease-out)",
  };

  // Índice do header: mesma tipografia do link plano que existia antes.
  const estiloIndice: React.CSSProperties = {
    fontSize: "var(--fs-12)",
    fontWeight: 400,
    letterSpacing: "0.1em",
    color: corTexto,
    textTransform: "uppercase",
    transition: "color var(--dur-1) var(--ease-out)",
  };

  return (
    <header
      ref={headerRef}
      style={{
        position: "relative",
        zIndex: 100,
        height: "var(--header-h)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--s-8)",
        // Logo e ícones na mesma borda do conteúdo (.container de 1280px):
        // com o texto das dobras alinhado à esquerda, o logo a 24px da borda
        // da tela e o título a 80px liam como dois alinhamentos. Abaixo de
        // 1328px de largura o max() devolve os 24px de sempre. O % do padding
        // é medido sobre a largura do <body>, então a conta ignora a barra de
        // rolagem, como o próprio .container.
        padding: "0 max(var(--s-6), calc((100% - 1280px) / 2))",
        boxShadow: solido
          ? "0 4px 20px rgba(0,16,49,0.10)"
          : "0 4px 20px rgba(0,16,49,0)",
        transition: "box-shadow 450ms var(--ease-out)",
      }}
    >
      {/* O fundo é uma camada própria: animar a opacidade dela dá a mesma transição
          suave que o backgroundColor dava antes. z-index -1 a mantém atrás do
          conteúdo, dentro do stacking context do próprio header (z-index 100).

          Faixa branca quase opaca com um leve desfoque, como o header da
          AMAAN depois de rolar; o texto troca para navy junto (corTexto). Já
          foi branco a 20% com o texto em creme, que sumia sobre as seções
          claras, e depois vidro navy. */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          zIndex: -1,
          pointerEvents: "none",
          background: "rgba(255, 255, 255, 0.94)",
          backdropFilter: "blur(20px) saturate(160%)",
          WebkitBackdropFilter: "blur(20px) saturate(160%)",
          opacity: solido ? 1 : 0,
          transition: "opacity 450ms var(--ease-out)",
        }}
      />
      {/* Logo */}
      <a
        href="/"
        className="font-carla"
        style={{
          textDecoration: "none",
          flexShrink: 0,
          fontSize: "var(--fs-18)",
          fontWeight: 400,
          letterSpacing: "0.08em",
          color: corTexto,
          transition: "color 450ms var(--ease-out)",
        }}
      >
        {/* O "1" na rampa clara sobre o vídeo e na rampa fechada sobre o
            branco, onde a clara sumiria. */}
        ARCK<span className={solido ? "text-gold-fundo-claro" : "text-gold"}>1</span>PRO
      </a>

      {/* Nav desktop — dois índices agrupados. Cada um abre um dropdown com as
          rotas; o marginLeft auto empurra nav e sociais para a direita. */}
      <nav
        className="hidden lg:flex"
        style={{ alignItems: "center", gap: "var(--s-3)", marginLeft: "auto" }}
      >
        {navGrupos.map((grupo, i) => {
          const aberto = grupoAberto === grupo.label;
          return (
            <Fragment key={grupo.label}>
              {i > 0 && (
                <span aria-hidden style={estiloBarra}>
                  |
                </span>
              )}
              {/* relative ancora o dropdown neste índice, não no header inteiro. */}
              <div style={{ position: "relative" }}>
                <button
                  type="button"
                  className="nav-link font-sans"
                  onClick={() => setGrupoAberto(aberto ? null : grupo.label)}
                  aria-expanded={aberto}
                  aria-haspopup="true"
                  style={{
                    ...estiloIndice,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  {grupo.label}
                  <ChevronDown
                    size={14}
                    strokeWidth={2}
                    aria-hidden
                    style={{
                      transform: aberto ? "rotate(180deg)" : "none",
                      transition: "transform var(--dur-2) var(--ease-out)",
                    }}
                  />
                </button>

                {/* Sempre no HTML, só escondido: com o dropdown montado apenas
                    no clique, os links não existiam para o Google e as rotas
                    ficavam órfãs, alcançáveis só pelo sitemap. */}
                {(
                  <div
                    className="font-sans"
                    hidden={!aberto}
                    style={{
                      ...superficieMenu,
                      position: "absolute",
                      top: "calc(100% + var(--s-4))",
                      left: 0,
                      minWidth: 210,
                      display: aberto ? "flex" : "none",
                      flexDirection: "column",
                      gap: 2,
                      padding: "var(--s-2)",
                      borderRadius: 16,
                    }}
                  >
                    {grupo.itens.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setGrupoAberto(null)}
                        className="menu-item"
                        style={{
                          display: "block",
                          padding: "10px 14px",
                          borderRadius: 10,
                          fontSize: 14,
                          fontWeight: 500,
                          letterSpacing: "-0.01em",
                          color: "var(--ds-tinta)",
                          textDecoration: "none",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </Fragment>
          );
        })}
      </nav>

      {/* Sociais — no fim da direita, afastados da nav. O marginLeft soma ao
          gap do header, senão ficariam colados nos índices. */}
      <div
        className="hidden lg:flex"
        style={{ alignItems: "center", gap: "var(--s-4)", marginLeft: "var(--s-24)" }}
      >
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram da ARCK1PRO"
          className="nav-link"
          style={{
            display: "flex",
            color: corTexto,
            transition: "color 450ms var(--ease-out)",
          }}
        >
          <InstagramIcon />
        </a>
        <span aria-hidden style={estiloBarra}>
          |
        </span>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          className="nav-link"
          style={{
            display: "flex",
            color: corTexto,
            transition: "color 450ms var(--ease-out)",
          }}
        >
          <WhatsappIcon />
        </a>
      </div>

      {/* Toggle mobile (3 barras) */}
      <button
        ref={toggleRef}
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setGrupoAberto(null);
        }}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        className="flex lg:hidden"
        style={{
          flexShrink: 0,
          width: 40,
          height: 40,
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 5,
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: 0,
        }}
      >
        <span style={{ ...bar, transform: open ? "translateY(7px) rotate(45deg)" : "none" }} />
        <span style={{ ...bar, opacity: open ? 0 : 1 }} />
        <span style={{ ...bar, transform: open ? "translateY(-7px) rotate(-45deg)" : "none" }} />
      </button>

      {/* Menu mobile — mesmos dois grupos, em acordeão: o índice abre a lista de
          rotas no lugar, sem dropdown flutuante. */}
      {/* Painel sempre no HTML (links rastreáveis), exibido só quando aberto. */}
      {(
        <div
          className={`${open ? "flex" : "hidden"} lg:hidden font-sans`}
          hidden={!open}
          style={{
            ...superficieMenu,
            position: "absolute",
            top: "calc(100% + var(--s-2))",
            left: 0,
            right: 0,
            flexDirection: "column",
            gap: "var(--s-1)",
            padding: "var(--s-3)",
            borderRadius: 20,
          }}
        >
          {navGrupos.map((grupo) => {
            const aberto = grupoAberto === grupo.label;
            return (
              <div key={grupo.label}>
                <button
                  type="button"
                  onClick={() => setGrupoAberto(aberto ? null : grupo.label)}
                  aria-expanded={aberto}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "var(--s-3) var(--s-4)",
                    borderRadius: "var(--r-pill)",
                    fontSize: 16,
                    fontWeight: 600,
                    letterSpacing: "-0.01em",
                    color: "var(--ds-tinta)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  {grupo.label}
                  <ChevronDown
                    size={16}
                    strokeWidth={2}
                    aria-hidden
                    style={{
                      transform: aberto ? "rotate(180deg)" : "none",
                      transition: "transform var(--dur-2) var(--ease-out)",
                    }}
                  />
                </button>

                {grupo.itens.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setOpen(false);
                        setGrupoAberto(null);
                      }}
                      className="menu-item"
                      hidden={!aberto}
                      style={{
                        display: aberto ? "block" : "none",
                        // Recuo alinha as rotas sob o rótulo do grupo.
                        padding: "10px 16px 10px 28px",
                        borderRadius: 10,
                        fontSize: 15,
                        fontWeight: 500,
                        letterSpacing: "-0.01em",
                        color: "var(--ds-cinza)",
                        textDecoration: "none",
                      }}
                    >
                      {item.label}
                    </a>
                  ))}
              </div>
            );
          })}
        </div>
      )}
    </header>
  );
}
