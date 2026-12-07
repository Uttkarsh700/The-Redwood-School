import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { LegalCallout, LegalLayout, LegalPagination } from "@/components/legal/legal-layout";
import s from "@/components/legal/legal.module.css";
import { approvedForPublication, legalDetails, legalGroups, legalId, type DocumentId, type LegalHeading } from "@/lib/data/legal";
import { policies } from "./content";

const publishedDocuments = new Set<DocumentId>(["privacy-policy", "terms-of-service", "cookie-settings"]);
const previewDrafts = process.env.NODE_ENV === "development" && !approvedForPublication;

export const metadata: Metadata = {
  title: "Redwood Legal Center | The Redwood School",
  description: "Read Redwood’s privacy, website and enrollment policies and manage your cookie preferences.",
  alternates: { canonical: "/policies" },
  robots: previewDrafts ? { index: false, follow: true } : undefined,
};

const documents = [...legalGroups[0].entries, ...legalGroups[1].entries].map(entry => {
  const policy = policies[entry.id];
  const visible = publishedDocuments.has(entry.id) || approvedForPublication || previewDrafts;
  const sections = visible ? policy.sections.map(section => ({
    ...section, id: entry.id + "--" + legalId(section.title),
  })) : [];
  return { ...entry, information: policy.information, visible, sections };
});

const headings: LegalHeading[] = documents.flatMap(doc => [
  { id: doc.id, title: doc.label },
  ...doc.sections.map(({ id, title, nested }) => ({ id, title, nested })),
]);

function neighbor(index: number) {
  const doc = documents[index];
  return doc ? { title: doc.label, href: "#" + doc.id } : undefined;
}

export default async function LegalCenterPage() {
  // Keep the build from freezing the policy state before production settings are available.
  await connection();
  return <LegalLayout headings={headings}>
    <h1 className="sr-only">Redwood Legal Center</h1>
    {previewDrafts && <LegalCallout title="Publication pending">
      <p>You’re viewing the draft policies. Their effective date and business details are awaiting confirmation.</p>
    </LegalCallout>}
    {documents.map((doc, index) => <article key={doc.id} id={doc.id} tabIndex={-1} aria-labelledby={doc.id + "-title"} className={s.prose}>
      <h2 id={doc.id + "-title"}>{doc.label}</h2>
      {doc.visible ? <>
        {doc.id !== "cookie-settings" && <div className={s.metadata}>
          {legalDetails.effective && <span>Effective date <time dateTime={legalDetails.effective.iso}>{legalDetails.effective.label}</time></span>}
          {legalDetails.updated && <span>Last updated <time dateTime={legalDetails.updated.iso}>{legalDetails.updated.label}</time></span>}
        </div>}
        <LegalCallout title="Information"><p>{doc.information}</p></LegalCallout>
        {doc.sections.map(section => section.nested
          ? <div key={section.id}><h4 id={section.id} tabIndex={-1}>{section.title}</h4>{section.body}</div>
          : <section key={section.id}><h3 id={section.id} tabIndex={-1}>{section.title}</h3>{section.body}</section>)}
        <LegalPagination previous={neighbor(index - 1)} next={neighbor(index + 1)} />
      </> : <p>Publication pending. <Link href="/#admissions">Contact admissions</Link> for information about this policy.</p>}
    </article>)}
  </LegalLayout>;
}
