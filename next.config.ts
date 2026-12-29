import type { NextConfig } from "next";
import {
  HOST_CANONICO,
  PAGINAS_ANTIGAS,
  POSTS_APOSENTADOS,
  POSTS_REDIRECIONADOS_301,
} from "./lib/redirecionamentos";

// Cabeçalhos de segurança aplicados a todas as rotas.
const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

const nextConfig: NextConfig = {
  // Sem isto o Next elege a raiz do workspace pelo lockfile mais proximo e acaba
  // escolhendo a pasta de usuario (ha um package-lock.json solto la). Raiz errada
  // significa Turbopack vigiando aquela arvore inteira, o que na pratica fez o
  // watcher perder alteracoes do globals.css e servir CSS defasado no dev.
  //
  // ATENCAO ao mexer aqui: trocar `root` NAO invalida o cache do Turbopack.
  // O cache em .next/dev/cache guarda a raiz antiga e segue vigiando a arvore
  // errada mesmo com o config certo - foi assim que 117 processos de postcss
  // vazaram segurando 7 GB de RAM e travando o `npm run dev`.
  // Sempre apague .next antes de subir o dev depois de alterar esta opcao.
  turbopack: {
    root: import.meta.dirname,
  },
  // Libera o acesso ao dev server por outros aparelhos na rede local.
  // Sem isto, o Next 16 bloqueia os assets de dev (JS/HMR) para origens != localhost,
  // e o React não hidrata no celular (toggle, simulador etc. ficam sem reagir).
  allowedDevOrigins: ['192.168.3.110', '192.168.3.*', '192.168.56.*'],
  images: {
    // Entrega AVIF (com fallback WebP) quando o navegador suporta.
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  // `permanent: true` emite 308, que é o 301 preservando o método. Toda URL
  // aqui tinha tráfego, link ou citação e respondia 404 — 404 com histórico é
  // autoridade jogada fora.
  async redirects() {
    return [
      // Host canônico, primeiro para não haver dois saltos. Se o www estiver
      // configurado como redirecionamento de domínio no painel da Vercel, a
      // plataforma responde antes da aplicação e o 308 tem de ser marcado lá.
      {
        source: '/:path*',
        has: [{ type: 'host', value: `www.${HOST_CANONICO}` }],
        destination: `https://${HOST_CANONICO}/:path*`,
        permanent: true,
      },

      // Páginas .html do site anterior.
      ...PAGINAS_ANTIGAS.map(({ origem, destino }) => ({
        source: origem,
        destination: destino,
        permanent: true,
      })),
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/contato.html', destination: '/#contato', permanent: true },
      { source: '/empreendimentos.html', destination: '/portobelo', permanent: true },
      { source: '/portifolios/:path*', destination: '/portobelo', permanent: true },
      { source: '/portfolios/:path*', destination: '/portobelo', permanent: true },
      { source: '/politica_privacidade.html', destination: '/', permanent: true },

      // Listagem de empreendimentos do site anterior, sem o .html.
      { source: '/empreendimentos', destination: '/portobelo', permanent: true },

      // /contato respondia 404. O formulário e os canais vivem no rodapé, que
      // já tem id="contato".
      { source: '/contato', destination: '/#contato', permanent: true },

      // Unificação de conteúdo: status 301 explícito (permanent: true gera 308).
      ...POSTS_REDIRECIONADOS_301.map(({ slug, destino }) => ({
        source: `/blog/${slug}`,
        destination: destino,
        statusCode: 301,
      })),

      // Posts que saíram do CMS. Cada um redireciona pelo id da URL antiga,
      // pelo id com slug na cauda e pelo próprio slug.
      ...POSTS_APOSENTADOS.flatMap(({ id, slug, destino }) => [
        { source: `/blog/${id}`, destination: destino, permanent: true },
        { source: `/blog/${id}/:resto*`, destination: destino, permanent: true },
        ...(slug
          ? [{ source: `/blog/${slug}`, destination: destino, permanent: true }]
          : []),
      ]),

      // A Airticles limita o slug a 100 caracteres: ao fixar o slug destes dois
      // posts (02/12/2026) a URL longa antiga deixou de existir.
      {
        source: '/blog/planejamento-sucessorio-patrimonial-por-que-ativos-imobiliarios-pesam-mais-que-ativos-financeiros-no-inventario',
        destination: '/blog/planejamento-sucessorio-por-que-imoveis-pesam-no-inventario',
        permanent: true,
      },
      {
        source: '/blog/projecao-da-selic-para-2027-o-que-esperar-dos-juros-no-novo-mandato-e-como-isso-afeta-seus-investimentos',
        destination: '/blog/projecao-da-selic-para-2027',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
