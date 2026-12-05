import Link from "next/link";
import { unstable_cache } from "next/cache";
import styles from "./posts.module.css";
import connectToDatabase from "@/lib/db";
import { Post } from "@/models/Post";
import { Metadata } from "next";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "Constitutional Law Blog",
  description:
    "Read constitutional law blogs and legal analysis on fundamental rights, DPSP, case studies, and amendments by Aqsa Zam Zam Mirza Johar Baig.",
  alternates: { canonical: `${SITE_URL}/posts` },
  openGraph: {
    title: "Constitutional Law Blog | Aqsa Zam Zam Mirza Johar Baig",
    description:
      "Browse legal analysis articles covering constitutional rights, landmark cases, DPSP, and amendments.",
    url: `${SITE_URL}/posts`,
    images: [{ url: absoluteUrl("/profile.png"), width: 1200, height: 630, alt: "Aqsa Zam Zam Mirza Johar Baig – Law Blog" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [absoluteUrl("/profile.png")],
  },
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}): Promise<Metadata> {
  const { category, search } = await searchParams;
  if (!category && !search) return baseMetadata;

  return {
    ...baseMetadata,
    robots: {
      index: false,
      follow: true,
    },
    alternates: { canonical: `${SITE_URL}/posts` },
  };
}

import { FALLBACK_POSTS } from "@/data/fallbackPosts";

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const { category, search } = await searchParams;

  const getPosts = unstable_cache(
    async (cat?: string, q?: string) => {
      try {
        if (process.env.MONGODB_URI) {
          await connectToDatabase();
          let query: any = { published: true };
          if (cat && cat !== "All Categories") query.category = cat;
          if (q) {
            query.$or = [
              { title: { $regex: q, $options: "i" } },
              { content: { $regex: q, $options: "i" } }
            ];
          }
          const dbPosts = await Post.find(query).populate("author", "name").sort({ publishedAt: -1, createdAt: -1 }).lean();
          if (dbPosts && dbPosts.length > 0) {
            return JSON.parse(JSON.stringify(dbPosts));
          }
        }
      } catch (err) {
        console.warn("MongoDB unavailable or empty, serving fallback posts:", err);
      }

      // Filter fallback posts
      return FALLBACK_POSTS.filter((post) => {
        if (cat && cat !== "All Categories" && cat !== "") {
          if (post.category !== cat) return false;
        }
        if (q && q.trim() !== "") {
          const lower = q.toLowerCase();
          return (
            post.title.toLowerCase().includes(lower) ||
            post.summary.toLowerCase().includes(lower) ||
            post.tags.some(t => t.toLowerCase().includes(lower))
          );
        }
        return true;
      });
    },
    ['posts-list', category || 'all', search || 'none'],
    { revalidate: 3600 }
  );

  const posts = await getPosts(category, search);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Explore Insights</h1>
        <p className={styles.subtitle}>Browse through our technical engineering directory.</p>
        
        <form className={styles.searchBar}>
          <input 
            type="text" 
            name="search" 
            defaultValue={search || ""} 
            placeholder="Search articles..." 
            aria-label="Search articles"
            className={styles.searchInput}
          />
          <select name="category" aria-label="Category" defaultValue={category || ""} className={styles.searchInput}>
            <option value="">All Categories</option>
            <option value="General">General</option>
            <option value="AI & ML">AI & ML</option>
            <option value="Cloud Computing">Cloud Computing</option>
            <option value="Full Stack">Full Stack</option>
            <option value="System Design">System Design</option>
            <option value="Data Engineering">Data Engineering</option>
            <option value="Security">Security</option>
          </select>
          <button type="submit" className={styles.searchButton}>Filter</button>
        </form>
      </header>
      
      <div className={styles.grid}>
        {posts.length === 0 ? (
          <p className={styles.empty}>No articles found matching your criteria.</p>
        ) : (
          posts.map((post: any) => (
            <Link href={`/posts/${post.slug}`} key={post._id.toString()} className={styles.card}>
              <div className={styles.cardTag}>{post.category}</div>
              <h3 className={styles.cardTitle}>{post.title}</h3>
              <p className={styles.cardSummary}>{post.summary}</p>
              <div className={styles.cardFooter}>
                <span>{post.author?.name || 'Editorial Board'}</span>
                <span>{new Date(post.publishedAt || post.createdAt).toLocaleDateString()}</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
