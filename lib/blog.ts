import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Blog content lives in /content/blog as Markdown files with YAML
 * frontmatter. Add a post by dropping a new .md file in that folder.
 */

export type PostMeta = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  dateISO: string;
  dateLabel: string;
  readingTime: number;
  isSample: boolean;
};

export type Post = PostMeta & { content: string };

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function readingTime(content: string) {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function formatDate(date: string) {
  const d = new Date(`${date}T12:00:00Z`);
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

function parseFile(filename: string): Post | null {
  const filePath = path.join(BLOG_DIR, filename);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  if (!data.title || !data.date) return null;
  return {
    slug: filename.replace(/\.md$/, ""),
    title: String(data.title),
    category: String(data.category ?? "Journal"),
    excerpt: String(data.excerpt ?? ""),
    dateISO: String(data.date),
    dateLabel: formatDate(String(data.date)),
    readingTime: readingTime(content),
    isSample: Boolean(data.sample),
    content,
  };
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parseFile)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => b.dateISO.localeCompare(a.dateISO));
}

export function getRecentPosts(count: number): PostMeta[] {
  return getAllPosts().slice(0, count).map(({ content: _content, ...meta }) => meta);
}

export function getPostBySlug(slug: string): Post | null {
  return getAllPosts().find((p) => p.slug === slug) ?? null;
}
