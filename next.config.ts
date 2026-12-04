import type { NextConfig } from "next";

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
  // URLs do site antigo (HTML estático) que o Google ainda tinha indexadas,
  // algumas na primeira página, e que respondiam 404. O 308 transfere o
  // histórico para a página equivalente do site novo.
  async redirects() {
    return [
      // Versão www: o host canônico é sem www. Se o domínio www estiver
      // configurado na Vercel com redirect próprio, aquele roda antes deste;
      // nesse caso o tipo do redirect (hoje 307) precisa ser trocado no painel.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.arck1pro.com.br' }],
        destination: 'https://arck1pro.com.br/:path*',
        permanent: true,
      },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/contato', destination: '/#contato', permanent: true },
      { source: '/contato.html', destination: '/#contato', permanent: true },
      { source: '/empreendimentos', destination: '/portobelo', permanent: true },
      { source: '/empreendimentos.html', destination: '/portobelo', permanent: true },
      { source: '/portifolios/:path*', destination: '/portobelo', permanent: true },
      { source: '/portfolios/:path*', destination: '/portobelo', permanent: true },
      { source: '/incorporador.html', destination: '/sobre', permanent: true },
      { source: '/negocieseuterreno.html', destination: '/sobre', permanent: true },
      { source: '/politica_privacidade.html', destination: '/', permanent: true },
      // Post "quanto rende R$ 100 mil no ARI" saiu do ar; o tema agora é uma
      // página comercial própria, que herda o histórico da URL antiga.
      { source: '/blog/20666', destination: '/quanto-rende-100-mil', permanent: true },
      {
        source: '/blog/quanto-rende-r-100-mil-investidos-no-ari-frente-a-cdb-e-poupanca',
        destination: '/quanto-rende-100-mil',
        permanent: true,
      },
      // Post antigo de crédito com garantia real saiu do ar (404) e ainda
      // aparece ranqueando; o post atual sobre o mesmo tema herda o histórico.
      {
        source: '/blog/20662',
        destination: '/blog/credito-com-garantia-real-como-funciona-tipos-de-garantia-e-riscos',
        permanent: true,
      },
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
