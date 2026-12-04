import Link from "next/link";
import { notFound } from "next/navigation";
import s from "../../blog/page.module.css";

const notices = [
  { slug: "privacy", title: "Privacy Policy", intro: "This notice explains what happens when you send an admissions inquiry through this website.",
    sections: [
      ["What the form collects", "We ask for your name, email address, country of residence, program interest, and permission to contact you. You can also give us a phone number. The admissions system records your request, your consent, and when you submitted it."],
      ["How your inquiry is used", "The admissions team uses these details to respond to your inquiry and discuss your program options. The website stores inquiries on the server. Contact details are not included in the page address or displayed on public pages."],
      ["Scheduling and site preferences", "If a scheduling link is offered, you choose whether to open it. Details you enter on the booking provider’s website are subject to that provider’s privacy notice. You can check this website’s cookie settings in the footer."],
      ["Questions about your details", "You can ask admissions to correct your details, discuss how your inquiry is handled, or stop contacting you. Reply to an admissions message or request a conversation using the contact link below."],
    ] },
  { slug: "terms", title: "Terms of Use", intro: "These terms concern use of The Redwood School’s public website and admissions inquiry form.",
    sections: [
      ["Exploring programs", "Use the program outlines, articles, and practice examples to explore potential learning paths. Before enrolling, request the current curriculum, cohort schedule, tuition, and support arrangements for your selected program."],
      ["Making an inquiry", "Submit your own contact information or details you have permission to share. Sending the form requests a conversation. Enrollment and tuition obligations are governed by the enrollment agreement you accept separately."],
      ["Career information", "Career guides and market data provide context for exploring roles. Employment decisions are made by employers. Completing a program does not guarantee a job, placement, or a particular salary."],
    ] },
  { slug: "refunds", title: "Refund Policy", intro: "The admissions inquiry is free. For a paid enrollment, your cancellation and refund arrangements depend on the terms that apply to your program.",
    sections: [
      ["Before paying tuition", "Ask admissions for the refund and cancellation terms that apply to your program, cohort, and payment arrangement. Check the deadlines, any fees, and the process for submitting a request before accepting the enrollment agreement."],
      ["If you have already enrolled", "Use the contact channel in your enrollment agreement to request a cancellation or refund. Identify your program and cohort, and keep a copy of your request. Your agreement sets out the applicable process and amounts."],
      ["Finding your terms", "If you need help locating the terms for your enrollment, ask admissions to direct you to the appropriate team. Avoid putting payment-card information in an admissions inquiry."],
    ] },
];
export const dynamicParams = false;
export function generateStaticParams() { return notices.map(({ slug }) => ({ slug })); }
type Props = { params: Promise<{ slug: string }> };
async function getNotice({ params }: Props) {
  const { slug } = await params;
  return notices.find(item => item.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) { return { title: (await getNotice(props)).title + " | The Redwood School" }; }
export default async function PolicyPage(props: Props) {
  const notice = await getNotice(props);
  return <main className={s.page}><article><p className={s.label}>The Redwood School</p><h1>{notice.title}</h1><p className={s.intro}>{notice.intro}</p>
    {notice.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
    <footer><Link href="/#admissions">Contact admissions →</Link></footer></article></main>;
}
