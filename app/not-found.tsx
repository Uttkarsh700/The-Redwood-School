import Link from "next/link";
import s from "./blog/page.module.css";

export const metadata = { title: "Page not found | The Redwood School", robots: { index: false, follow: true } };

export default function NotFound() {
  return <main className={s.page}><h1>Page not found.</h1>
    <p>This address doesn’t lead to a Redwood page. <Link href="/">Return to the homepage</Link> or <Link href="/#programs">explore our programs</Link>.</p>
  </main>;
}
