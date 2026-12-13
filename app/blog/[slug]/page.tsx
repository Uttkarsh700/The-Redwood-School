import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/lib/data/blog";
import { PageSchema } from "@/components/search-schema";
import { articlePage, metadataFor } from "@/lib/seo";
import { programs } from "@/lib/data/programs";
import s from "../page.module.css";

export const dynamicParams = false;
export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }
type Props = { params: Promise<{ slug: string }> };
async function getGuide({ params }: Props) {
  const { slug } = await params;
  return articles.find(guide => guide.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const guide = await getGuide(props);
  return metadataFor(articlePage(guide), { article: true });
}
export default async function GuidePage(props: Props) {
  const guide = await getGuide(props);
  const related = articles.find(item => item.topic === guide.topic && item.slug !== guide.slug);
  const course = guide.topic === "ai-engineering" ? programs.find(p => p.id === "03")
    : guide.category === "Machine learning" ? programs.find(p => p.id === "02")
    : ["SQL", "Analytics"].includes(guide.category) ? programs.find(p => p.id === "01") : undefined;
  return <main className={s.page}><article>
    <PageSchema page={articlePage(guide)} article={guide} />
    <p className={s.label}><Link href="/blog">Blog</Link> / {guide.category}</p>
    <h1>{guide.title}</h1><p className={s.intro}>{guide.introduction}</p>
    {guide.author && <p>By {guide.author}</p>}
    {guide.publishedAt && <time dateTime={guide.publishedAt}>{guide.publishedAt.slice(0, 10)}</time>}
    <Image src={guide.cover} alt={guide.alt} width={900} height={400} sizes="(max-width: 900px) 88vw, 790px" className={s.cover} preload />
    {guide.sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
    <footer>{related && <Link href={"/blog/" + related.slug}>{related.title} →</Link>}
      {course && <Link href={course.href}>{course.name} →</Link>}
      <Link href="/blog#guides">Explore more guides →</Link><Link href="/#programs">Compare programs →</Link></footer>
  </article></main>;
}
