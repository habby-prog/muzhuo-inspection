import { client } from '../../lib/sanity';
import Image from 'next/image';
import { PortableText } from '@portabletext/react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE_URL } from '../../lib/site'
import { isSpanishSlug } from '../../lib/slug-lang';
import { getBlogSeo } from '../../lib/blog-seo';
import { OG_DEFAULT, OG_DEFAULT_IMAGES } from '../../lib/og';

async function getPost(slug: string) {
  const query = `*[_type == "post" && slug.current == $slug] | order(_updatedAt desc) [0] {
    title,
    mainImage,
    body,
    "authorName": author->name,
    "authorImage": author->image,
    publishedAt,
    _updatedAt,
    description
  }`;
  const post = await client.fetch(query, { slug });
  return post;
}

async function getRelatedPosts(slug: string) {
  // Pull a wider window, then keep the related block in the same language.
  // Without this filter an English article shows the latest Spanish posts
  // (and vice versa) because the query is ordered only by date.
  const query = `*[_type == "post" && slug.current != $slug] | order(publishedAt desc) [0...12] {
    title,
    "slug": slug.current,
    mainImage,
    publishedAt
  }`;
  const posts = await client.fetch(query, { slug });
  const isEs = isSpanishSlug(slug);
  const sameLanguage = posts.filter((p: { slug: string }) => isSpanishSlug(p.slug) === isEs);
  return (sameLanguage.length ? sameLanguage : posts).slice(0, 3);
}

export async function generateStaticParams() {
    const query = `*[_type == "post"]{"slug": slug.current}`;
    const slugs = await client.fetch(query);
    return slugs.map((s: { slug: string }) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: 'Post Not Found - Muzhuo Inspection' };
  const seo = getBlogSeo(params.slug);
  const metaTitle = seo?.metaTitle || post.title;
  const metaDescription = seo?.metaDescription || post.description || `Read about ${post.title} - Insights from Muzhuo Inspection on quality control, pre-shipment inspection, and factory audit services in China.`;
  const isEs = isSpanishSlug(params.slug);
  const url = `${SITE_URL}/blog/${params.slug}`;
  // Only append the brand when it will not push the title past the ~60
  // character SERP limit. Long keyword titles already say enough.
  const titleTag = metaTitle.length <= 40 ? `${metaTitle} | Muzhuo Inspection` : metaTitle;
  return {
    title: titleTag,
    description: metaDescription,
    openGraph: {
      title: titleTag,
      description: metaDescription,
      type: 'article',
      publishedTime: post.publishedAt,
      url,
      locale: isEs ? 'es_MX' : 'en_US',
      images: post.mainImage ? [ogImageUrl(post.mainImage)] : OG_DEFAULT_IMAGES,
    },
    twitter: {
      card: 'summary_large_image',
      title: titleTag,
      description: metaDescription,
      images: [post.mainImage ? ogImageUrl(post.mainImage) : OG_DEFAULT.url],
    },
    robots: { index: true, follow: true },
    alternates: { canonical: url, languages: isEs ? { es: url, 'x-default': url } : { en: url, 'x-default': url } },
  };
}

/** 每篇文章的稳定指纹编号：由 slug 派生，同一 slug 永远得到同一编号。 */
const articleRef = (slug: string) => {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return 'MZ-' + h.toString(36).toUpperCase().padStart(6, '0').slice(0, 6);
};

const BLUE = '#2B7FD8';

// --- FAQ extraction for FAQPage JSON-LD ---
// Several articles already carry a "Frequently asked questions" section inside
// the Sanity body. Rather than duplicating that text, read the question/answer
// pairs straight from the PortableText blocks so the structured data always
// matches what is on the page.

const stripFaqMark = (text: string) => text.replace(/^[❓❔?]+\s*/, '').trim();

function blockText(block: any): string {
  if (!block || block._type !== 'block' || !Array.isArray(block.children)) return '';
  return block.children.map((c: any) => c.text || '').join('').trim();
}

function extractBodyFaqs(body: any[]): { q: string; a: string }[] {
  if (!Array.isArray(body)) return [];
  const out: { q: string; a: string }[] = [];
  let inFaq = false;
  let pending: string | null = null;
  for (const block of body) {
    if (!block || block._type !== 'block') continue;
    const style = block.style || 'normal';
    const text = blockText(block);
    if (style === 'h2') {
      inFaq = /^(faqs?|frequently asked questions|preguntas frecuentes)$/i.test(text.replace(/[:.]$/, ''));
      pending = null;
      continue;
    }
    if (!inFaq || !text) continue;
    if (style === 'h3') {
      pending = stripFaqMark(text);
      continue;
    }
    if (/^[❓❔]/.test(text)) {
      pending = stripFaqMark(text);
      continue;
    }
    if (pending) {
      out.push({ q: pending, a: text });
      pending = null;
    }
  }
  return out;
}

function buildFaqItems(body: any[], extra?: { q: string; a: string }[]) {
  const seen = new Set<string>();
  const items: { q: string; a: string }[] = [];
  for (const item of [...extractBodyFaqs(body), ...(extra || [])]) {
    const key = item.q.toLowerCase().slice(0, 60);
    if (!item.q || !item.a || seen.has(key)) continue;
    seen.add(key);
    items.push(item);
  }
  return items.slice(0, 12);
}
const YELLOW = '#F4D758';
const RED = '#E84A5F';

/**
 * OG 社交分享图：复用 getImageUrl，仅把宽度提到 1200（社交卡片推荐最小宽度）。
 */
const ogImageUrl = (source: any) => getImageUrl(source).replace('w=800', 'w=1200');

const getImageUrl = (source: any) => {
    if (!source) return '/placeholder.svg';
    const ref = source.asset._ref;
    const dimensions = ref.split('-')[2];
    const [width, height] = dimensions.split('x');
    const extension = ref.split('-')[3];
    return `https://cdn.sanity.io/images/57037go6/production/${ref.replace('image-', '').replace(`-${extension}`, '.'+extension)}?w=800&auto=format`;
};

// Sanity 自定义区块里的文字有时是富文本数组（span 对象），直接渲染会报
// "Objects are not valid as a React child"。这里统一拍平成纯文本。
const toText = (v: any): string => {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return String(v);
  if (Array.isArray(v)) return v.map(toText).join('');
  if (typeof v === 'object') return toText(v.text ?? v.children ?? '');
  return '';
};

const ptComponents = {
  types: {
    image: ({ value }: { value: any }) => {
      if (!value?.asset?._ref) return null;
      return (
        <div className="relative my-10 w-full h-96 rounded-xl overflow-hidden shadow-md">
          <Image src={getImageUrl(value)} alt={value.alt || 'Image in article'} layout="fill" objectFit="contain" />
        </div>
      );
    },

    table: ({ value }: { value: any }) => {
      if (!value?.rows?.length) return null;
      return (
        <div className="overflow-x-auto my-8 rounded-xl border border-gray-200 shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead style={{ background: `linear-gradient(135deg, ${BLUE}, #1a5fa8)` }}>
              <tr>
                {value.rows[0].cells.map((cell: any, i: number) => (
                  <th key={i} className="px-4 py-3.5 text-left text-sm font-semibold text-white">{toText(cell)}</th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {value.rows.slice(1).map((row: any, ri: number) => (
                <tr key={ri} className={ri % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  {row.cells.map((cell: any, ci: number) => (
                    <td key={ci} className="px-4 py-3 text-sm text-gray-700">{toText(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },

    highlight: ({ value }: { value: any }) => {
      const icon = value.icon || '💡';
      return (
        <div className="my-6 p-5 rounded-xl border-l-4 flex gap-3" style={{ borderLeftColor: YELLOW, backgroundColor: '#FFFDF0' }}>
          <span className="text-xl flex-shrink-0 mt-0.5">{icon}</span>
          <div className="prose prose-sm max-w-none text-gray-800">
            {toText(value.text)}
          </div>
        </div>
      );
    },

    'tip-box': ({ value }: { value: any }) => {
      return (
        <div className="my-6 p-5 rounded-xl flex gap-3 shadow-sm" style={{ backgroundColor: '#F0F7FF', borderLeft: `4px solid ${BLUE}` }}>
          <span className="text-xl flex-shrink-0 mt-0.5">{value.icon || '💡'}</span>
          <div>
            {value.title && <h4 className="font-bold text-sm mb-1" style={{ color: BLUE }}>{toText(value.title)}</h4>}
            <p className="text-sm text-gray-700">{toText(value.text)}</p>
          </div>
        </div>
      );
    },

    divider: () => {
      return (
        <div className="my-10 flex items-center gap-3">
          <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, transparent, ${BLUE}40, transparent)` }} />
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: YELLOW }} />
          <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, transparent, ${BLUE}40, transparent)` }} />
        </div>
      );
    },

    'stat-highlight': ({ value }: { value: any }) => {
      return (
        <div className="my-6 p-5 rounded-xl text-center shadow-sm" style={{ backgroundColor: '#F0F7FF', border: `1px solid ${BLUE}20` }}>
          <div className="text-3xl font-bold mb-1" style={{ color: BLUE }}>{value.number || ''}</div>
          <p className="text-sm text-gray-600">{value.text || ''}</p>
        </div>
      );
    },
  },

  marks: {
    link: ({ children, value }: any) => {
      const href = value?.href || '#';
      return (
        <a href={href} style={{ color: BLUE }} className="underline hover:opacity-80 transition-opacity" target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    },
    strong: ({ children }: any) => {
      return <strong style={{ color: BLUE }}>{children}</strong>;
    },
    'highlight-mark': ({ children }: any) => {
      return <mark style={{ backgroundColor: `${YELLOW}60`, padding: '0 4px', borderRadius: '3px' }}>{children}</mark>;
    },
    'cta-mark': ({ children }: any) => {
      return <span className="font-bold" style={{ color: RED }}>{children}</span>;
    },
  },

  block: {
    h2: ({ children }: any) => (
      <h2 className="text-2xl font-bold mt-12 mb-5 pb-3" style={{
        color: BLUE,
        borderBottom: `3px solid ${YELLOW}`,
        paddingLeft: '14px',
        borderLeft: `4px solid ${BLUE}`,
      }}>
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-xl font-bold mt-8 mb-3" style={{ color: BLUE }}>
        {children}
      </h3>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="my-6 py-4 px-5 italic rounded-r-xl" style={{
        borderLeft: `4px solid ${YELLOW}`,
        backgroundColor: '#FFFDF0',
      }}>
        {children}
      </blockquote>
    ),
    normal: ({ children }: any) => (
      <p className="mb-4 leading-relaxed text-gray-700">{children}</p>
    ),
  },
};

// Service CTA at the end of every article. Spanish posts get Spanish labels and
// the Spanish landing pages (/es/...). Before 2026-12-05 every post shipped the
// English CTA, so 46 Spanish articles all pointed at the English service pages
// and only 7 of them linked to the Spanish PSI page at all.
const SERVICE_CTA = {
  en: {
    heading: 'Need this checked before it ships?',
    body:
      'We inspect at the factory and supervise loading across mainland China. Reports include dated ' +
      'photos and are issued in English, Chinese or Spanish, normally within 24 hours.',
    links: [
      { href: '/services/psi', label: 'Pre-shipment inspection (PSI) \u2192' },
      { href: '/services/factory-audit', label: 'Factory audit \u2192' },
      { href: '/container-loading-supervision', label: 'Container loading supervision \u2192' },
      { href: '/sample-report', label: 'Sample inspection report \u2192' },
    ],
    continueHeading: 'Continue reading',
    relatedHeading: 'Related reading',
  },
  es: {
    heading: '\u00bfNecesitas verificar la mercanc\u00eda antes de embarcar?',
    body:
      'Inspeccionamos en f\u00e1brica y supervisamos la carga en toda China continental. Los informes ' +
      'incluyen fotos fechadas y se emiten en espa\u00f1ol, ingl\u00e9s o chino, normalmente en 24 horas.',
    links: [
      { href: '/es/inspeccion-previa-al-embarque', label: 'Inspecci\u00f3n previa al embarque (PSI) \u2192' },
      { href: '/es/auditoria-de-fabrica', label: 'Auditor\u00eda de f\u00e1brica \u2192' },
      { href: '/es/supervision-de-carga', label: 'Supervisi\u00f3n de carga \u2192' },
      { href: '/sample-report', label: 'Informe de inspecci\u00f3n de muestra \u2192' },
    ],
    continueHeading: 'Sigue leyendo',
    relatedHeading: 'Lecturas relacionadas',
  },
};

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  // 未知 slug 必须返回真正的 404（此前返回 200 + 空壳页，属于 soft 404，
  // 会让 Google 把垃圾/失效 URL 当成有效页面抓取；2026-11-29 修复）
  if (!post) notFound();

  const related = await getRelatedPosts(params.slug);
  const seo = getBlogSeo(params.slug);
  const heading = seo?.h1 || post.title;
  const copy = SERVICE_CTA[isSpanishSlug(params.slug) ? 'es' : 'en'];
  // Extract FAQ Q&A from the article body even when there is no curated
  // blog-seo entry, so new posts get FAQPage JSON-LD from their own
  // "Frequently asked questions" section instead of silently losing it.
  const faqItems = buildFaqItems(post.body, seo?.faqs);
  const pageUrl = `${SITE_URL}/blog/${params.slug}`;
  // html lang / og:locale are handled in app/layout.tsx (LANG_SIGNAL_SCRIPT)
  // and generateMetadata above; keep this component free of lang side effects.
  const faqJsonLd = faqItems.length >= 2 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;
  const articleJsonLd = {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: heading,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt || post.publishedAt,
    author: { '@type': 'Organization', name: 'Muzhuo Inspection', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Muzhuo Inspection', url: SITE_URL },
    description: post.description || 'Quality control insights for importers',
    image: post.mainImage ? [getImageUrl(post.mainImage)] : undefined,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: pageUrl },
    ],
  };

  return (
    <div className="bg-white px-6 py-32 lg:px-8">
      <div className="mx-auto max-w-3xl text-base leading-7 text-gray-700">
        <nav className="flex mb-8 text-sm text-gray-400" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-2">
            <li><a href="/" style={{ color: BLUE }} className="hover:opacity-80">Home</a></li>
            <li><span className="mx-2">/</span></li>
            <li><a href="/blog" style={{ color: BLUE }} className="hover:opacity-80">Blog</a></li>
            <li><span className="mx-2">/</span></li>
            <li className="text-gray-500 truncate max-w-[200px]">{post.title}</li>
          </ol>
        </nav>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
        {faqJsonLd && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        )}

        <div className="mb-6">
          <div className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4" style={{ backgroundColor: `${YELLOW}40`, color: '#8B7A20' }}>
            Blog
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl leading-tight" style={{ color: BLUE }}>
            {heading}
          </h1>
          {post.publishedAt && (
            <p className="mt-3 text-sm text-gray-400">
              Published {new Date(post.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              {post.authorName && ` by ${post.authorName}`}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-400">
            Article ref {articleRef(params.slug)} — compiled from Muzhuo Inspection field records.
          </p>
          {seo?.lead && (
            <p className="mt-6 text-lg leading-8 text-gray-600">
              {seo.lead}
            </p>
          )}
        </div>

        {post.mainImage && (
          <div className="relative my-8 w-full h-80 sm:h-96 rounded-xl overflow-hidden shadow-md">
            <Image src={getImageUrl(post.mainImage)} alt={post.title || 'Main blog image'} layout="fill" objectFit="cover" />
          </div>
        )}

        <div className="mx-auto" style={{ maxWidth: '720px' }}>
          {post.body && <PortableText value={post.body} components={ptComponents} />}
        </div>

        {seo?.faqs && seo.faqs.length > 0 && (
          <section className="mx-auto mt-14 border-t border-gray-200 pt-10" style={{ maxWidth: '720px' }} aria-labelledby="extra-faq-heading">
            <h2 id="extra-faq-heading" className="text-2xl font-bold mb-6" style={{ color: BLUE }}>
              {seo.faqHeading || 'Frequently asked questions'}
            </h2>
            <div className="space-y-6">
              {seo.faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#1f2937' }}>{f.q}</h3>
                  <p className="text-gray-700 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {seo?.links && seo.links.length > 0 && (
          <section className="mx-auto mt-14 border-t border-gray-200 pt-10" style={{ maxWidth: '720px' }} aria-labelledby="next-steps-heading">
            <h2 id="next-steps-heading" className="text-2xl font-bold mb-6" style={{ color: BLUE }}>
              {copy.continueHeading}
            </h2>
            <ul className="space-y-4">
              {seo.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="block rounded-xl border border-gray-200 p-5 hover:border-gray-300 transition-colors">
                    <span className="block font-semibold" style={{ color: BLUE }}>{l.label}</span>
                    <span className="mt-1 block text-sm text-gray-500">{l.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mx-auto mt-16 rounded-2xl border border-slate-200 bg-slate-50 p-8" style={{ maxWidth: '720px' }} aria-labelledby="services-cta-heading">
          <h2 id="services-cta-heading" className="text-xl font-bold mb-3" style={{ color: BLUE }}>
            {copy.heading}
          </h2>
          <p className="text-slate-600 mb-5 text-sm leading-6">
            {copy.body}
          </p>
          <ul className="grid gap-3 sm:grid-cols-2 text-sm font-semibold">
            {copy.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block rounded-lg border border-slate-200 bg-white px-4 py-3 hover:border-primary-500" style={{ color: BLUE }}>{l.label}</a>
              </li>
            ))}
          </ul>
        </section>

        {related && related.length > 0 && (
          <section className="mx-auto mt-16 border-t border-gray-200 pt-10" style={{ maxWidth: '720px' }} aria-labelledby="related-heading">
            <h2 id="related-heading" className="text-2xl font-bold mb-6" style={{ color: BLUE }}>
              {copy.relatedHeading}
            </h2>
            <ul className="space-y-4">
              {related.map((r: any) => (
                <li key={r.slug}>
                  <a href={`/blog/${r.slug}`} className="block rounded-xl border border-gray-200 p-5 hover:border-gray-300 transition-colors">
                    <span className="block font-semibold text-gray-800">{r.title}</span>
                    {r.publishedAt && (
                      <span className="mt-1 block text-sm text-gray-400">
                        {new Date(r.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
