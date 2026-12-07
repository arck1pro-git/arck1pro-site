// Identidade canônica do site, compartilhada por metadata, sitemap, robots e
// JSON-LD.
//
// Cada arquivo declarava a própria cópia de 'https://arck1pro.com.br' — quatro
// no total. Host divergente entre canonical, sitemap e schema é exatamente o
// que espalha os sinais entre www e raiz, então a string vive num lugar só.

export const SITE_URL = 'https://arck1pro.com.br'

export const SITE_NAME = 'ARCK1PRO'

/** Âncoras do grafo de JSON-LD declarado no layout raiz. Referenciar por @id
 *  evita repetir o nó da organização em cada página. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

/** Imagem de compartilhamento. É um arquivo próprio de 1200x630: a hero.png
 *  usada antes tem 2,7 MB, acima do limite prático do WhatsApp e do X, que
 *  simplesmente não geravam o preview. */
export const OG_IMAGE = '/og.jpg'
export const OG_IMAGE_ALT =
  'ARCK1PRO — hub de estruturação imobiliária no litoral catarinense'

/** Aviso que acompanha toda chamada para o ARI. */
export const AVISO_REGULATORIO =
  'O ARI é um produto de investimento estruturado e o acesso depende de qualificação prévia do investidor. Este conteúdo é informativo e não constitui oferta pública de valores mobiliários.'
