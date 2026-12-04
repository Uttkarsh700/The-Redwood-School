import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/lib/data/blog";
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
  return { title: guide.title + " | The Redwood School", description: guide.description };
}
export default async function GuidePage(props: Props) {
  const guide = await getGuide(props);
  return <main className={s.page}><article>
    <p className={s.label}><Link href="/blog">The Redwood Blog</Link> / {guide.category}</p>
    <h1>{guide.title}</h1><p className={s.intro}>{guide.introduction}</p>
    <Image src={guide.cover} alt={guide.alt} width={900} height={400} sizes="(max-width: 900px) 88vw, 790px" className={s.cover} />
    {guide.sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
    <footer><Link href="/blog#guides">Explore more guides →</Link><Link href="/#programs">Compare programs →</Link></footer>
  </article></main>;
}
