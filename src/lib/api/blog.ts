import { apiFetch, ApiList, ApiSuccess } from "./client"
import { tiptapToHtml, estimateReadingTime } from "../tiptap-to-html"
import { LOCAL_POSTS, LOCAL_CATEGORIES } from "@/content/blog/posts"

// ── Types ─────────────────────────────────────────────────────────────────────

export interface BlogCategory {
    id: string
    name: string
    slug: string
    createdAt: string
    updatedAt: string
}

export interface BlogAuthor {
    id: string
    name: string
    bio: string | null
    avatarUrl: string | null
}

export interface BlogPostSummary {
    id: string
    title: string
    slug: string
    excerpt: string | null
    coverImageUrl: string | null
    authorId: string | null
    categoryId: string | null
    tags: string[]
    status: "published" | "draft" | "archived"
    publishedAt: string | null
    createdAt: string
    updatedAt: string
}

export interface BlogPostFull extends BlogPostSummary {
    content: any
    seoTitle: string | null
    seoDescription: string | null
    author: BlogAuthor | null
    category: BlogCategory | null
}

// ── Component-ready shapes ────────────────────────────────────────────────────

export interface BlogPostForCard {
    id: string
    slug: string
    title: string
    excerpt: string | null
    coverImage: string | null
    category: { id: string; name: string; slug: string } | null
    tags: string[]
    readingTime: number
    publishedAt: string | null
    createdAt: string
}

export interface BlogPostForPage extends BlogPostForCard {
    content: string
    seoTitle: string | null
    seoDescription: string | null
    author: BlogAuthor | null
}

export interface BlogListParams {
    page?: number
    limit?: number
    search?: string
    category?: string   // category slug
    tag?: string
    sort?: "newest" | "oldest"
}

// ── Adapters ──────────────────────────────────────────────────────────────────

export function adaptPostToCard(
    post: BlogPostSummary,
    categories: BlogCategory[]
): BlogPostForCard {
    const category = categories.find((c) => c.id === post.categoryId) ?? null
    return {
        id: post.id,
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        coverImage: post.coverImageUrl,
        category: category
            ? { id: category.id, name: category.name, slug: category.slug }
            : null,
        tags: post.tags ?? [],
        readingTime: 3,
        publishedAt: post.publishedAt,
        createdAt: post.createdAt,
    }
}

export function adaptPostToPage(post: BlogPostFull): BlogPostForPage {
    return {
        id: post.id,
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        coverImage: post.coverImageUrl,
        category: post.category
            ? { id: post.category.id, name: post.category.name, slug: post.category.slug }
            : null,
        tags: post.tags ?? [],
        readingTime: estimateReadingTime(post.content),
        publishedAt: post.publishedAt,
        createdAt: post.createdAt,
        content: tiptapToHtml(post.content),
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
        author: post.author,
    }
}

// ── Server fetchers (RSC + ISR) ───────────────────────────────────────────────

export async function getBlogPosts(params?: BlogListParams): Promise<{
    posts: BlogPostForCard[]
    pagination: ApiList<BlogPostSummary>["pagination"]
}> {
    const page = params?.page ?? 1
    const limit = params?.limit ?? 12

    // Posts from the admin panel (skipped quietly if the API is down)
    let apiPosts: BlogPostForCard[] = []
    try {
        const [postsRes, categoriesRes] = await Promise.all([
            apiFetch<ApiList<BlogPostSummary>>("/blog/posts", {
                revalidate: 60,
                tags: ["blog-posts"],
                params: { page: 1, limit: 100, sort: "newest" },
            }),
            apiFetch<ApiSuccess<BlogCategory[]>>("/blog/categories", {
                revalidate: 300,
                tags: ["blog-categories"],
            }),
        ])
        apiPosts = postsRes.data.map((p) => adaptPostToCard(p, categoriesRes.data ?? []))
    } catch {
        apiPosts = []
    }

    // Posts stored in the website itself, plus API posts with a different slug
    const localSlugs = new Set(LOCAL_POSTS.map((p) => p.slug))
    let all: BlogPostForCard[] = [
        ...LOCAL_POSTS.map(({ content: _c, seoTitle: _t, seoDescription: _d, author: _a, ...card }) => card),
        ...apiPosts.filter((p) => !localSlugs.has(p.slug)),
    ]

    if (params?.category) all = all.filter((p) => p.category?.slug === params.category)
    if (params?.tag) all = all.filter((p) => p.tags.some((t) => t.toLowerCase() === params.tag!.toLowerCase()))
    if (params?.search) {
        const q = params.search.toLowerCase()
        all = all.filter((p) => `${p.title} ${p.excerpt ?? ""} ${p.tags.join(" ")}`.toLowerCase().includes(q))
    }
    const time = (p: BlogPostForCard) => new Date(p.publishedAt ?? p.createdAt).getTime()
    all.sort((a, b) => (params?.sort === "oldest" ? time(a) - time(b) : time(b) - time(a)))

    const total = all.length
    const totalPages = Math.max(1, Math.ceil(total / limit))
    return {
        posts: all.slice((page - 1) * limit, page * limit),
        pagination: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
    }
}

export async function getBlogPostBySlug(
    slug: string
): Promise<BlogPostForPage | null> {
    const local = LOCAL_POSTS.find((p) => p.slug === slug)
    if (local) return local
    try {
        const res = await apiFetch<ApiSuccess<BlogPostFull>>(
            `/blog/posts/${slug}`,
            {
                revalidate: 60,
                tags: [`blog-post-${slug}`],
            }
        )
        return adaptPostToPage(res.data)
    } catch {
        return null
    }
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
    try {
        const res = await apiFetch<ApiSuccess<BlogCategory[]>>("/blog/categories", {
            revalidate: 300,
            tags: ["blog-categories"],
        })
        const apiCats = res.data ?? []
        return [...LOCAL_CATEGORIES, ...apiCats.filter((c) => !LOCAL_CATEGORIES.some((l) => l.slug === c.slug))]
    } catch {
        return LOCAL_CATEGORIES
    }
}