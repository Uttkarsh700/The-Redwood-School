import type { Metadata } from "next";
import { articles, type Article } from "./data/blog";
import { programs } from "./data/programs";

export const origin = "https://www.theredwoodschool.com";
export const brand = "The Redwood School";
export const absolute = (path: string) => new URL(path, origin).href;
export const preview = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
export type Program = (typeof programs)[number];

export type PublicPage = {
  path: string; name: string; title: string; description: string;
  image: string; imageAlt: string; modified?: string; published?: string;
};

function page(path: string, name: string, title: string, description: string, card: string): PublicPage {
  return { path, name, title, description, image: "/share/" + card, imageAlt: name + " | " + brand };
}

export const home = page("/", brand, "The Redwood School | Data Analytics, Data Science & AI Courses",
  "Explore live online programs in data analytics, data science and applied AI engineering. Compare curricula, hands-on projects and career support at The Redwood School.", "home");
export const blog = page("/blog", "Data and AI blog", "Data Science, Analytics & AI Blog | " + brand,
  "Read Redwood’s practical guides to SQL, forecasting, AI engineering and career development, with examples you can use in your next project or technical interview.", "blog");
export const faq = page("/resources/faq", "Frequently asked questions", "Program, Tuition & Admissions FAQs | " + brand,
  "Find answers about Redwood programs, live classes, tuition, admissions, technical requirements and career support before choosing your learning path.", "faq");
export const legal = page("/policies", "Redwood Legal Center", "Privacy, Terms & Enrollment Policies | " + brand,
  "Read The Redwood School’s privacy, cookie, tuition and refund policies, terms of service, student code of conduct and career services disclaimer in one place.", "policies");

export function coursePage(program: Program): PublicPage {
  return {
    path: program.href, name: program.name, title: program.name + " Course | " + brand,
    description: program.description + " Study live online for " + program.duration + " with hands-on projects and instructor guidance.",
    image: program.href + "/opengraph-image.png", imageAlt: program.name + " at " + brand,
  };
}

export function articlePage(article: Article): PublicPage {
  return { ...page("/blog/" + article.slug, article.title, article.title + " | " + brand,
    article.searchDescription ?? article.description, "article-" + article.slug), published: article.publishedAt, modified: article.updatedAt };
}

export const pages = [home, blog, faq, legal, ...programs.map(coursePage), ...articles.map(articlePage)];

export function metadataFor(p: PublicPage, options: { article?: boolean; noindex?: boolean } = {}): Metadata {
  const url = absolute(p.path);
  const image = { url: absolute(p.image), alt: p.imageAlt, width: 1200, height: 630 };
  return {
    title: p.title, description: p.description, alternates: { canonical: url },
    robots: { index: !preview && !options.noindex, follow: true },
    openGraph: { title: p.title, description: p.description, url, siteName: brand, locale: "en_US", images: [image],
      ...(options.article ? { type: "article", publishedTime: p.published, modifiedTime: p.modified } : { type: "website" }) },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [image] },
  };
}
