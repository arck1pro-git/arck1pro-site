import type { MetadataRoute } from 'next'
import { getPublishedPosts, postDate, postSlug } from '@/lib/airticles'
import { COMPARATIVOS } from '@/lib/comparativos'
import { SITE_URL } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  // /empreendimentos e /contato saíram daqui junto com as páginas: estavam
  // listadas e respondiam 404, o que derruba a confiança do sitemap inteiro.
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [`${SITE_URL}/og.jpg`],
    },
    {
      url: `${SITE_URL}/confianca`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ari`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/simulador`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/portobelo`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/sobre`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ]

  // As 10 comparações (/cdb, /poupanca etc.) saem da mesma fonte que gera as
  // rotas, então uma comparação nova entra no sitemap sozinha.
  const comparativos: MetadataRoute.Sitemap = COMPARATIVOS.map((c) => ({
    url: `${SITE_URL}/${c.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  // Posts do blog — falha em silêncio se a API estiver indisponível no build.
  //
  // getPublishedPosts percorre todas as páginas da API e descarta os
  // agendados. Com o `limit: '200'` de antes a API devolvia só os 50
  // primeiros, e os agendados entravam no sitemap com data de 2027.
  let postRoutes: MetadataRoute.Sitemap = []
  try {
    const posts = await getPublishedPosts()
    // postSlug, e não post.id: o id só existe como atalho que redireciona para
    // o slug, e sitemap com URL que redireciona é URL desperdiçada.
    postRoutes = posts.map((post) => ({
      url: `${SITE_URL}/blog/${postSlug(post)}`,
      lastModified: new Date(post.updatedAt ?? postDate(post) ?? now),
      changeFrequency: 'monthly',
      priority: 0.6,
    }))
  } catch {
    // sem posts no sitemap quando a API não responde
  }

  return [...staticRoutes, ...comparativos, ...postRoutes]
}
