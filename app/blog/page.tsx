import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { AdmissionsForm } from "@/components/ui/admissions-form";
import { countries } from "@/lib/data/admissions";
import { articles, topics, type Article } from "@/lib/data/blog";
import s from "./index.module.css";

export const metadata = {
  title: "The Redwood Blog | The Redwood School",
  description: "Practical guides to AI engineering, data, machine learning, and careers from The Redwood School.",
};

type Params = Promise<Record<string, string | string[] | undefined>>;

function catalogLink(topic?: string, query?: string) {
  const params = new URLSearchParams();
  if (topic) params.set("topic", topic);
  if (query) params.set("q", query);
  return "/blog" + (params.size ? "?" + params.toString() : "") + "#guides";
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <Link className={s.card} href={"/blog/" + article.slug}>
      <div className={s.thumbnail}>
        <Image src={article.cover} alt={article.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 900px) 43vw, (max-width: 1320px) 29vw, 365px" />
      </div>
      <p className={s.category}>{article.category}</p>
      <h3>{article.title}</h3>
      <p className={s.excerpt}>{article.description}</p>
    </Link>
  );
}

function AdvisorPanel() {
  return (
    <aside className={s.advisor} id="admissions" aria-labelledby="blog-advisor-title">
      <div className={s.advisorCopy}>
        <h2 id="blog-advisor-title">Thinking about a career change?</h2>
        <p>Talk through the work you want to do, the skills you already have, and which Redwood program fits.</p>
        <Image src="/assets/story/review.webp" alt="A pair of developers discussing a project" width={560} height={320} sizes="(max-width: 760px) 85vw, 430px" />
      </div>
      <AdmissionsForm countries={countries} />
    </aside>
  );
}

export default async function BlogPage({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const activeTopic = topics.find(topic => topic.id === params.topic);
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 120) : "";
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const isFiltered = Boolean(query || activeTopic);
  const rows = topics.filter(topic => !activeTopic || topic.id === activeTopic.id).map(topic => ({
    ...topic,
    entries: articles.filter(article => {
      if (article.topic !== topic.id) return false;
      const text = [article.title, article.category, topic.label, article.description, article.introduction].join(" ").toLowerCase();
      return terms.every(term => text.includes(term));
    }),
  })).filter(topic => topic.entries.length);
  const total = rows.reduce((count, row) => count + row.entries.length, 0);

  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <Link className={s.strip} href="/blog/choose-your-data-and-ai-path">
          <span>Choosing between data and AI?</span> <strong>Find your path <span aria-hidden="true">→</span></strong>
        </Link>
        <header className={s.masthead}>
          <h1>The Redwood Blog<span aria-hidden="true">.</span></h1>
          <p>Field notes on building with data and AI, and finding your place in the work.</p>
        </header>
        <div id="guides" className={s.catalog}>
          <div className={s.tools}>
            <nav aria-label="Blog topics" className={s.topics}>
              <Link href={catalogLink(undefined, query)} aria-current={!activeTopic ? "true" : undefined}>All topics</Link>
              {topics.map(topic => (
                <Link key={topic.id} href={catalogLink(topic.id, query)} data-topic={topic.id}
                  aria-current={activeTopic?.id === topic.id ? "true" : undefined}>{topic.label}</Link>
              ))}
            </nav>
            <form key={query} role="search" className={s.search} action="/blog#guides" method="get">
              {activeTopic && <input type="hidden" name="topic" value={activeTopic.id} />}
              <input type="search" name="q" aria-label="Search articles" placeholder="Search articles" defaultValue={query} maxLength={120} />
              <button type="submit" aria-label="Submit search">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" />
                </svg>
              </button>
            </form>
          </div>
          {query && <div className={s.results}><p>{total} {total === 1 ? "article" : "articles"} for <strong>“{query}”</strong></p><Link href={catalogLink(activeTopic?.id)}>Clear search</Link></div>}
          {!total && <div className={s.empty}><h2>No articles found</h2><p>Try a broader term such as “SQL” or “forecast”.</p><Link href={catalogLink()}>Browse all articles →</Link></div>}
          {rows.map((row, index) => (
            <Fragment key={row.id}>
              <section className={s.row} aria-labelledby={"blog-" + row.id}>
                <div className={s.rowTitle}>
                  <h2 id={"blog-" + row.id}>{row.label}</h2>
                  {!isFiltered && row.entries.length > 3 && <Link className={s.more} href={catalogLink(row.id)}>View all {row.entries.length} <span aria-hidden="true">→</span></Link>}
                </div>
                <div className={s.grid}>{(isFiltered ? row.entries : row.entries.slice(0, 3)).map(article => <ArticleCard key={article.slug} article={article} />)}</div>
              </section>
              {!isFiltered && index === 1 && <AdvisorPanel />}
            </Fragment>
          ))}
          {!isFiltered && <aside className={s.projectLink}>
            <h2>See what you could build.</h2>
            <Link className={s.projectAction} href="/#projects">Explore the projects <span aria-hidden="true">↗</span></Link>
          </aside>}
        </div>
      </div>
    </main>
  );
}
