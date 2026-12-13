import { absolute, blog, brand, home, type Program, type PublicPage } from "@/lib/seo";
import { contactEmail, enquiriesEmail, socialProfiles } from "@/lib/data/contact";
import type { Article } from "@/lib/data/blog";
import { programs } from "@/lib/data/programs";

const organization = { "@id": absolute("/#organization") };
const website = { "@id": absolute("/#website") };
type Entity = Record<string, unknown>;

function Graph({ nodes }: { nodes: Entity[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function SiteSchema() {
  return <Graph nodes={[
    { "@type": "EducationalOrganization", ...organization, name: brand, url: absolute("/"), logo: absolute("/assets/redwood-logo.svg"),
      description: home.description, email: contactEmail,
      contactPoint: { "@type": "ContactPoint", contactType: "General enquiries", email: enquiriesEmail },
      sameAs: socialProfiles.flatMap(profile => profile.url?.startsWith("https://") ? [profile.url] : []) },
    { "@type": "WebSite", ...website, name: brand, url: absolute("/"), inLanguage: "en", publisher: organization },
  ]} />;
}

type Props = { page: PublicPage; program?: Program; article?: Article; questions?: { question: string; answer: string }[] };

export function PageSchema({ page, program, article, questions }: Props) {
  const url = absolute(page.path);
  const webpage: Entity = { "@type": questions ? "FAQPage" : page === blog ? "CollectionPage" : "WebPage",
    "@id": url + "#webpage", url, name: page.name, description: page.description, inLanguage: "en", isPartOf: website };
  const nodes = [webpage];
  if (page === home) {
    webpage.mainEntity = { "@id": absolute("/#programs") };
    nodes.push({ "@type": "ItemList", "@id": absolute("/#programs"), name: "Data and AI programs",
      itemListElement: programs.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(p.href) })) });
  }
  if (page.path !== "/") {
    const crumbs = [home, ...(article ? [blog] : []), page];
    const breadcrumb = { "@id": url + "#breadcrumbs" };
    webpage.breadcrumb = breadcrumb;
    nodes.push({ "@type": "BreadcrumbList", ...breadcrumb,
      itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, name: crumb.name, item: absolute(crumb.path) })) });
  }
  if (questions) webpage.mainEntity = questions.map(q => ({ "@type": "Question", name: q.question,
    acceptedAnswer: { "@type": "Answer", text: q.answer } }));
  if (program) {
    webpage.mainEntity = { "@id": url + "#course" };
    nodes.push({ "@type": "Course", "@id": url + "#course", url, name: program.name, description: program.description,
      provider: organization, teaches: program.topics, educationalLevel: program.audience, inLanguage: "en",
      coursePrerequisites: program.audience === "For beginners" ? "No previous coding experience required."
        : "Experience writing and debugging Python, using Git, and reading REST API and database code.",
      hasCourseInstance: { "@type": "CourseInstance", "@id": url + "#online", courseMode: "Live online",
        name: program.name + " · " + program.duration, ...(program.duration === "4 months" ? { duration: "P4M" } :
          program.duration === "6 months" ? { duration: "P6M" } : {}) },
      offers: { "@type": "Offer", url: url + "#tuition", priceCurrency: "USD", price: program.tuition } });
  }
  if (article) {
    webpage.mainEntity = { "@id": url + "#article" };
    nodes.push({ "@type": "BlogPosting", "@id": url + "#article", mainEntityOfPage: { "@id": url + "#webpage" },
      headline: article.title, description: article.description, articleSection: article.category, url, inLanguage: "en",
      image: [absolute(article.cover), absolute(page.image)], publisher: organization,
      author: article.author ? { "@type": "Person", name: article.author } : undefined,
      datePublished: article.publishedAt, dateModified: article.updatedAt });
  }
  return <Graph nodes={nodes} />;
}
