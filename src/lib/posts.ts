// Placeholder content store. Replace with the CMS later.
export type Post = { slug: string; type: "news" | "articles"; date: string; category: string; title: Record<string, string>; excerpt: Record<string, string>; image?: string };
export const posts: Post[] = [];
