import {
  decodeSlug,
  getEmDashCollection,
  getTaxonomyTermsWithCacheHint,
  InvalidCursorError,
  type TaxonomyTerm
} from 'emdash'

export type PostPage = NonNullable<Awaited<ReturnType<typeof getPostPage>>>

export async function getPostPage(url: URL, where?: Record<string, string>) {
  const cursor = url.searchParams.get('cursor') || undefined
  const { entries, nextCursor, cacheHint, error } = await getEmDashCollection('posts', {
    where,
    orderBy: { published_at: 'desc' },
    limit: 20,
    cursor
  })

  if (error) {
    // The live loader can wrap InvalidCursorError in a collection error.
    if (cursor && (error instanceof InvalidCursorError || error.message.includes('Invalid pagination cursor:'))) {
      return null
    }
    throw error
  }
  return { entries, cursor, nextCursor, cacheHint }
}

// Hierarchical categories include their child terms under the parent.
function findTerm(terms: TaxonomyTerm[], slug: string): TaxonomyTerm | undefined {
  for (const term of terms) {
    if (term.slug === slug) return term
    const child = findTerm(term.children, slug)
    if (child) return child
  }
}

export async function getTermArchive(taxonomy: 'category' | 'tag', rawSlug: string | undefined, url: URL) {
  const slug = decodeSlug(rawSlug)
  if (!slug) return null

  const { data, cacheHint } = await getTaxonomyTermsWithCacheHint(taxonomy, { includeCounts: false })
  const term = findTerm(data, slug)
  if (!term) return null

  const page = await getPostPage(url, { [taxonomy]: term.slug })
  return page && { term, page, cacheHint }
}
