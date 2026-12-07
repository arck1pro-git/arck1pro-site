import Link from "next/link";
import { apiUrl, getPublishedPosts, postDate, postSlug, type Post } from "@/lib/airticles";

// Blog da home no desenho de "Do blog da Salte": título e "Ver todos" numa
// linha, quatro artigos com a capa arredondada em cima e o título e a data
// embaixo, sem caixa em volta. Fundo cinza-claro.

function extractImage(post: Post): string | null {
  const direta = apiUrl(post.coverImageUrl ?? null);
  if (direta) return direta;
  const match = post.html?.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match ? apiUrl(match[1]) : null;
}

const formatoData = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", timeZone: "America/Sao_Paulo" });

function dataDoPost(post: Post) {
  const d = postDate(post);
  if (!d) return null;
  const data = new Date(d);
  return Number.isNaN(data.getTime()) ? null : formatoData.format(data);
}

export default async function BlogSection() {
  let posts: Post[] = [];
  let error = false;

  try {
    posts = (await getPublishedPosts()).slice(0, 4);
  } catch (err) {
    console.error("[BlogSection] Airticles API error:", err);
    error = true;
  }

  return (
    <section id="blog" className="ds-secao ds-secao--cinza">
      <div className="ds-container reveal">
        <div className="ds-topo ds-topo--linha">
          <h2 className="ds-h2">Do blog da ARCK1PRO</h2>
          <Link href="/blog" className="ds-pill ds-pill--claro">
            Ver todos
          </Link>
        </div>

        {error || posts.length === 0 ? (
          <p className="ds-texto">
            {error ? "Não foi possível carregar os artigos no momento." : "Nenhum artigo publicado ainda."}
          </p>
        ) : (
          <div className="ds-artigos">
            {posts.map((post) => {
              const imageUrl = extractImage(post);
              const data = dataDoPost(post);
              return (
                <Link key={post.id} href={`/blog/${postSlug(post)}`} className="ds-artigo">
                  <div className="ds-artigo__img">
                    {imageUrl && <div aria-hidden style={{ backgroundImage: `url(${imageUrl})` }} />}
                  </div>
                  <div>
                    <h3 className="ds-artigo__titulo">{post.title}</h3>
                    {data && <p className="ds-meta" style={{ margin: "6px 0 0" }}>{data}</p>}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
