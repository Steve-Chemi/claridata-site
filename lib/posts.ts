import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import type { Locale } from "@/lib/i18n/config";

export interface PostMeta {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  date: string;
  author: string;
  image?: string;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  contentHtml: string;
}

const contentRoot = path.join(process.cwd(), "content", "insights");

function postsDir(locale: Locale) {
  return path.join(contentRoot, locale);
}

/** Espace insécable avant la ponctuation double, pour éviter un « ? » isolé en fin de titre. */
function tidy(text: string): string {
  return text.replace(/ ([?!:;»])/g, "\u00a0$1");
}

function computeReadingMinutes(markdown: string): number {
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function getPosts(locale: Locale): PostMeta[] {
  const dir = postsDir(locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data, content } = matter(raw);
      return {
        slug,
        title: tidy(data.title ?? slug),
        summary: tidy(data.summary ?? ""),
        category: data.category ?? "",
        tags: data.tags ?? [],
        date: data.date ?? "",
        author: data.author ?? "CLARIDATA",
        image: data.image,
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
        ogImage: data.ogImage,
        readingMinutes: computeReadingMinutes(content),
      } satisfies PostMeta;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPost(locale: Locale, slug: string): Promise<Post | null> {
  const file = path.join(postsDir(locale), `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf-8");
  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);
  return {
    slug,
    title: tidy(data.title ?? slug),
    summary: tidy(data.summary ?? ""),
    category: data.category ?? "",
    tags: data.tags ?? [],
    date: data.date ?? "",
    author: data.author ?? "CLARIDATA",
    image: data.image,
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    ogImage: data.ogImage,
    readingMinutes: computeReadingMinutes(content),
    contentHtml: processed.toString(),
  };
}

export function formatDate(date: string, locale: Locale): string {
  try {
    return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(date));
  } catch {
    return date;
  }
}
