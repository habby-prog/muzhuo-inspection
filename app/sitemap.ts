import { MetadataRoute } from 'next'
import { client } from './lib/sanity'
import { SITE_URL } from './lib/site'

// 每小时重新生成，保证新发布的文章能及时进 sitemap
export const revalidate = 3600

async function getBlogEntries(): Promise<{ slug: string; updated: string }[]> {
  try {
    const query = `*[_type == "post" && defined(slug.current)]{
      "slug": slug.current,
      "updated": coalesce(_updatedAt, publishedAt)
    }`
    const rows = await client.fetch(query)
    return rows.filter((r: any) => r.slug)
  } catch (e) {
    console.error('Failed to fetch blog slugs for sitemap:', e)
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const domain = SITE_URL

  // 静态页面的真实内容更新日期（人工维护，取该页面文件最后一次实质改动的日期）。
  // 之前静态页没有 lastModified，Google 只能按历史抓取节奏来，/services/psi 自 10-17 起
  // 再没被重抓，11-16 的扩写等于白做；补上日期是为了给出明确的"这页变了"信号。
  const lastMod: Record<string, string> = {
    '': '2026-11-16',
    '/es': '2026-12-03',
    '/es/inspeccion-previa-al-embarque': '2026-12-03',
    '/es/supervision-de-carga': '2026-12-04',
    '/es/auditoria-de-fabrica': '2026-12-05',
    '/services': '2026-11-17',
    '/services/factory-audit': '2026-11-17',
    '/services/psi': '2026-11-17',
    '/container-loading-supervision': '2026-11-17',
    '/aql-calculator': '2026-11-30',
    '/aql-calculator-guide': '2026-11-24',
    '/blog': '2026-11-27',
    '/case-studies': '2026-11-20',
    '/sample-report': '2026-11-23',
    '/about': '2026-11-16',
    '/contact': '2026-11-16',
    '/privacy': '2026-11-16',
    '/terms': '2026-11-16',
  }
  const page = (path: string, changeFrequency: 'monthly' | 'weekly' | 'yearly', priority: number) => ({
    url: path ? `${domain}${path}` : domain,
    lastModified: new Date(`${lastMod[path] || '2026-11-16'}T00:00:00Z`),
    changeFrequency,
    priority,
  })

  const staticPages: MetadataRoute.Sitemap = [
    page('', 'monthly', 1),
    page('/es', 'monthly', 0.9),
    page('/es/inspeccion-previa-al-embarque', 'monthly', 0.8),
    page('/es/supervision-de-carga', 'monthly', 0.8),
    page('/es/auditoria-de-fabrica', 'monthly', 0.8),
    page('/services', 'monthly', 0.8),
    page('/services/factory-audit', 'monthly', 0.7),
    page('/services/psi', 'monthly', 0.7),
    page('/container-loading-supervision', 'monthly', 0.8),
    page('/aql-calculator', 'monthly', 0.7),
    page('/aql-calculator-guide', 'monthly', 0.7),
    page('/blog', 'weekly', 0.6),
    page('/case-studies', 'monthly', 0.7),
    page('/sample-report', 'monthly', 0.7),
    page('/about', 'monthly', 0.5),
    page('/contact', 'monthly', 0.5),
    page('/privacy', 'yearly', 0.3),
    page('/terms', 'yearly', 0.3),
  ]

  const posts = await getBlogEntries()
  // Sanity 里存在同 slug 重复文档（新旧两版），sitemap 只保留最新更新的一版
  const latestBySlug = new Map<string, { slug: string; updated: string }>()
  for (const p of posts) {
    const prev = latestBySlug.get(p.slug)
    if (!prev || new Date(p.updated).getTime() > new Date(prev.updated).getTime()) latestBySlug.set(p.slug, p)
  }
  const blogPages: MetadataRoute.Sitemap = Array.from(latestBySlug.values()).map((p) => ({
    url: `${domain}/blog/${p.slug}`,
    lastModified: p.updated ? new Date(p.updated) : undefined,
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...staticPages, ...blogPages]
}
