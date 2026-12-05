import Image from "next/image";
import Link from "next/link";
import { AdmissionsForm } from "@/components/ui/admissions-form";
import { countries } from "@/lib/data/admissions";
import { analyticsProgram as program } from "@/lib/data/analytics-program";
import { articles } from "@/lib/data/blog";
import { modules, roles, faqs } from "./course-content";
import { AdmissionsStrip } from "./admissions-strip";
import { PaymentLink } from "./payment-link";
import { RelatedPrograms } from "../related-programs";
import s from "./program.module.css";

export const metadata = {
  title: "Data Analytics & AI Program | The Redwood School",
  description: "Learn Excel, SQL, Python, data visualization, and applied AI through Redwood’s four-month, live online Data Analytics & AI program. Build practical projects and develop professional analytical skills.",
  openGraph: {
    title: "Data Analytics & AI at The Redwood School",
    description: "Develop practical analytical skills through live instruction, hands-on projects, AI-assisted learning, and professional career preparation.",
    type: "website",
  },
};

const fee = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(program.tuition);
const certificate = "/assets/programs/analytics-completion-preview.svg";
const syllabus = program.href + "/syllabus.txt";
const employers = ["Google", "Microsoft", "Amazon", "Meta", "Adobe", "NVIDIA", "IBM", "Accenture"];
const reading = [
  { slug: "why-a-join-doubled-your-total", category: "Data analytics", title: "The SQL join worked. Why did revenue double?" },
  { slug: "roadmap-to-a-career-in-data", category: "Career development", title: "Your roadmap to a career in data analytics" },
  { slug: "walk-someone-through-a-project", category: "Portfolio & interviews", title: "How to explain a data project in five minutes" },
].map(teaser => ({ ...articles.find(article => article.slug === teaser.slug)!, ...teaser }));
const sources = [
  ["Excel", "Formulas & pivot tables", "https://support.microsoft.com/en-us/excel"],
  ["PostgreSQL", "Queries & joins", "https://www.postgresql.org/docs/current/tutorial.html"],
  ["pandas", "Dataframes & grouping", "https://pandas.pydata.org/docs/getting_started/index.html"],
];

function Photo({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return <Image src={src} alt={alt} fill sizes={sizes} />;
}

export default function DataAnalyticsProgram() {
  return <main className={s.page}>
    <div className={s.shell}>
      <section className={s.hero} id="program-intro" aria-labelledby="program-title">
        <div className={s.heroPhoto}><Image src="/assets/perspective/data-career.webp" alt="A professional working on a laptop beside a sunlit office window" fill sizes="(max-width: 670px) 94vw, (max-width: 1200px) 35vw, 425px" preload /></div>
        <div className={s.heroText}><div className={s.tags}><span>For beginners</span><span>Live online</span><span>Project-based learning</span></div>
          <h1 id="program-title">Data Analytics <br />&amp; AI</h1>
          <p>Learn how to turn complex data into clear business decisions. Work with Excel, SQL, Python, visualization tools, and AI while developing practical projects with live instruction and personal guidance.</p>
          <div className={s.actions}><a href="#admissions" className={s.black}>Book a call ↗</a><a href={syllabus} download className={s.outline}>Get the syllabus ↓</a></div>
          <small className={s.note}>No previous coding experience required.</small>
        </div>
      </section>
      <div className={s.toolRibbon}><span>Inside the toolkit</span><b>Excel</b><b><img src="/assets/experience/logos/postgresql.svg" alt="" />SQL</b><b><img src="/assets/experience/logos/python.svg" alt="" />Python</b><b>Power BI</b><b>AI tools</b></div>

      <section className={s.overview} id="overview" aria-labelledby="overview-heading">
        <h2 id="overview-heading">A practical path into data analytics, built around live learning.</h2>
        <p className={s.blurb}>Start with the fundamentals. Learn to investigate a business question independently, check the evidence, and explain your findings to the people making the decision.</p>
        <dl className={s.metrics}>
          <div><dt>Program length</dt><dd>{program.duration}</dd></div>
          <div><dt>No coding experience required</dt><dd>Beginner-friendly</dd></div>
          <div><dt>Upfront tuition in USD<br /><a href="#tuition">View payment options →</a></dt><dd>{fee}</dd></div>
        </dl>
        <h3>What you’ll learn to do</h3>
        <ul className={s.triad}><li><i aria-hidden="true">Σ</i><b>Work with complex data</b>Clean, organize, and validate records in Excel, SQL, and Python.</li><li><i aria-hidden="true">⌘</i><b>Find the answers that matter</b>Investigate changes in performance and check AI-assisted analysis.</li><li><i aria-hidden="true">↗</i><b>Communicate with confidence</b>Build a visual report and explain the decision it supports.</li></ul>
      </section>

      <section id="careers" className={s.feature} aria-labelledby="work-heading">
        <h2 id="work-heading">Revenue went up.<br /><em>Did the business actually grow?</em></h2>
        <div className={s.scenario}><p>Returns, discounts, and the cost of acquiring customers can change the story behind rising sales. Clean the transaction records and compare two reporting periods. Which products drove the increase? How much did returns offset it?</p><p>Bring those findings together in a recommendation that someone running the business can act on.</p>
          <figure><div className={s.scenarioPhoto}><Photo src="/assets/story/analysis.webp" alt="An analyst comparing a printed chart with handwritten notes" sizes="(max-width: 670px) 85vw, 50vw" /></div>
            <figcaption>The numbers tell you what happened. Analysis helps you understand why.</figcaption></figure>
        </div>
        <div className={s.subsection}><h3>Four career paths that use these skills.</h3><p className={s.intro}>Teams in retail, finance, healthcare, and technology all depend on people who can investigate a number and explain it. Here’s how the work differs across roles.</p>
          <div className={s.roles}>{roles.map(([role, text, tools]) => <article key={role}><h4>{role}</h4><p>{text}</p><small>{tools}</small></article>)}</div>
          <p className={s.note}>Opportunities depend on your experience, education, location, skills, and the employer’s requirements.</p>
        </div>
        <div className={s.subsection}><h3>What can an operations research analyst earn?</h3>
          <p className={s.intro}>In May 2025, the U.S. median annual wage for this related occupation was $88,940. Here’s the spread across workers nationwide.</p>
          <dl className={s.payChart} aria-label="U.S. annual wages for operations research analysts, May 2025">
            <div><dt>10th percentile</dt><dd>$57,060</dd></div><div><dt>Median</dt><dd>$88,940</dd></div><div><dt>90th percentile</dt><dd>$159,910</dd></div>
          </dl><p className={s.outlook}><strong>12%</strong> projected employment growth, 2025–2035</p><p className={s.note}>These are national occupational wages. Entry pay and graduate earnings vary. Operations research roles typically require a degree and additional mathematics training.</p><a className={s.cite} href="https://www.bls.gov/ooh/math/operations-research-analysts.htm">U.S. Bureau of Labor Statistics · May 2025 wage data ↗</a>
        </div>
      </section>

      <section id="project" className={s.profile} aria-labelledby="portfolio-heading">
        <h2 id="portfolio-heading">Your portfolio after Redwood</h2>
        <div className={s.profileGrid}><div><p className={s.small}>Featured portfolio project</p><h3>Business performance analysis</h3><p>Use a business dataset to investigate revenue, customer behavior, and product performance. Write a recommendation and show the technical work behind it.</p></div>
          <div><h4>Technical work</h4><ul className={s.chips}>{["Data quality checks", "SQL metrics", "Python exploration", "Reporting", "AI verification", "Recommendations"].map(label => <li key={label}>{label}</li>)}</ul>
            <details className={s.inlineDetails}><summary>See what you’ll build</summary><p>A documented SQL project, an analytical notebook, a business report, a visual analysis, a written case study, and a presentation.</p></details></div>
          <div><h4>What employers can evaluate</h4><p>How you framed the question, chose a method, checked the results, and explained the decision. A reviewer can follow a source record through to the final chart.</p></div>
        </div>
      </section>
      <section className={s.timeline}><div className={s.widePhoto}><Photo src="/assets/experience/pair-programming.jpg" alt="Two people comparing notes and reviewing code on a laptop" sizes="(max-width: 1250px) 92vw, 1120px" /></div>
        <div><h2>From your first dataset to a complete professional case study.</h2><ol><li><strong>Understand the problem</strong>Identify the decision, the records you need, and what a useful answer would look like.</li><li><strong>Build the evidence</strong>Prepare the data, validate your results, and refine the analysis through feedback.</li><li><strong>Present your findings</strong>Show what changed, explain your choices, and recommend a next step.</li></ol></div>
      </section>
      <section className={s.companies}><h2>Learn alongside professionals from companies around the world.</h2>
        <ul>{employers.map(name => <li key={name}><img src={"/assets/companies/" + name.toLowerCase() + ".svg"} width="25" height="25" alt="" />{name}</li>)}</ul>
      </section>

      <section className={s.curriculum} id="curriculum" aria-labelledby="curriculum-heading">
        <header className={s.center}><h2 id="curriculum-heading">The Data Analytics<br />&amp; AI curriculum</h2><p>Eight modules across four months. Start with spreadsheet fundamentals, develop your SQL and Python skills, and bring the work together in a professional portfolio project.</p></header>
        <div className={s.units}>{modules.map(unit => <details key={unit.title}><summary><span><b>{unit.title}</b><small>Month {unit.month}</small></span><i aria-hidden="true" /></summary>
          <div><p>{unit.lesson}</p><p><strong>Tools</strong> {unit.tools}</p><p><strong>What you’ll build</strong> {unit.work}</p></div></details>)}</div>
        <div className={s.syllabus}><div><h3>Take the syllabus with you.</h3><p>Download the program guide with all eight modules, their tools, and project deliverables. The detailed syllabus is in preparation.</p><a href={syllabus} download className={s.outline}>Get the syllabus ↓</a><small className={s.note}>Data Analytics &amp; AI · Program guide (.txt)</small></div>
          <div className={s.syllabusArt}><Photo src="/assets/story/notebook.jpg" alt="A notebook, a laptop, and colored notes on a project table" sizes="(max-width: 670px) 85vw, 35vw" /></div></div>
        <div className={s.docs}><h3>Tools you’ll work with throughout the program.</h3><p className={s.blurb}>Work from the same technical references analysts use to collect, investigate, and communicate data.</p><div>{sources.map(([name, label, href]) => <a key={name} href={href}><strong>{name} ↗</strong><span>{label}</span></a>)}</div></div>
      </section>

      <section id="support" className={s.support}><header className={s.center}><h2>Online learning, with people you can <mark>turn to.</mark></h2>
        <p>Bring the workbook that won’t balance or the chart you’re struggling to explain. Work through it in a live session, get feedback, and use the next draft in your portfolio.</p></header>
        <article className={s.supportCard}><h3>Learn live. Get feedback on your work.</h3><p>Follow a technical demonstration and ask why a calculation works. When your result differs, show an instructor the first row where it changes and work out what to check next.</p>
          <Link className={s.outline} href="/#experience">See how learning works ↗</Link>
          <div className={s.reviewVisual}><img src="/assets/programs/doodle-sitting.webp" alt="" /><div><span>Review note</span><strong>“Which row should appear just once?”</strong><small>Check the order key before the next join.</small></div></div>
        </article>
        <article className={s.supportCard}><h3>Use what you learn on meaningful problems.</h3><p>Reconcile a total in Excel, recreate it in SQL, and rerun it in a notebook. Ask AI to suggest a different query, then check whether it returns the same orders.</p><a className={s.outline} href="#project">Explore the projects ↑</a>
          <div className={s.pipeline}><span><small>Prepare the data</small>orders.xlsx</span><b aria-hidden="true">→</b><span><small>Investigate</small>revenue.sql</span><b aria-hidden="true">→</b><span><small>Share findings</small>review.ipynb</span></div>
        </article>
        <article id="career-support" className={s.supportCard}><h3>Prepare for the next step in your career.</h3><p>Turn your projects into case studies, strengthen your resume, and practice explaining technical choices in interviews. Make your LinkedIn and GitHub profiles point to work a reviewer can explore.</p>
          <details className={s.inlineDetails}><summary>Explore career support</summary><ul><li>Organize portfolio projects into documented case studies.</li><li>Write resume entries that connect skills with project results.</li><li>Present your work clearly on LinkedIn and GitHub.</li><li>Practice technical questions and project walkthroughs.</li><li>Read job descriptions and plan applications for suitable roles.</li></ul></details><img className={s.drawing} src="/assets/programs/doodle-strolling.webp" alt="" /></article>
      </section>

      <section className={s.certificate} id="certificate"><header className={s.center}><h2>A Redwood certificate to share with your portfolio.</h2><p>After you meet the completion requirements, add your certificate to LinkedIn and link it to a case study that shows your work.</p></header>
        <figure><a href={certificate}><Image src={certificate} alt="Sample Redwood Certificate of Completion for the Data Analytics & AI Program" width={1448} height={1086} unoptimized /></a>
          <figcaption><a className={s.outline} href={certificate}>View sample certificate ↗</a><p>A Redwood certificate recognizes program completion. University degrees, government accreditation, and third-party certifications are separate credentials.</p></figcaption></figure>
      </section>

      <section className={s.paths}><header className={s.center}><h2>Bring what you know from your previous experience.</h2><p>Your industry knowledge can give you a head start on the questions worth asking. Here are three ways to apply it.</p></header>
        <div className={s.pathGrid}>
          <article><small>Retail &amp; e-commerce</small><h3>Which products get returned, and why?</h3><p>Trace returns by product category and compare them with sales and customer feedback.</p><details className={s.inlineDetails}><summary>Explore the retail project</summary><p>Use Excel and SQL to calculate return rates, check the denominator, and recommend which products merit investigation.</p></details></article>
          <article><small>Operations &amp; supply chain</small><h3>When does demand peak?</h3><p>Compare busy periods to understand what staffing and inventory a team might need.</p><details className={s.inlineDetails}><summary>Explore the operations project</summary><p>Group past demand with Python, visualize seasonal patterns, and test a forecast against a week you held back.</p></details></article>
          <article><small>Customer &amp; marketing analytics</small><h3>Why do customers come back?</h3><p>Explore repeat purchases and retention across groups of customers.</p><details className={s.inlineDetails}><summary>Explore the customer project</summary><p>Use SQL and Python to group customers by first purchase, compare repeat orders at the same age, and explain changes in retention.</p></details></article>
        </div>
        <aside className={s.interview}><p>Think like an analyst</p><h3>“Your dashboard and the finance report disagree. What would you check first?”</h3><p>Understanding where a number came from is part of the job. How would you narrow down the difference?</p><details className={s.inlineDetails}><summary>Work through the answer</summary><p>Compare date ranges, filters, data sources, and metric definitions. Trace an order through both reports, checking for duplicates, missing transactions, refunds, and differences in grouping.</p></details></aside>
      </section>
      <section className={s.reading}><div className={s.sectionTitle}><div><h2>From the Redwood Blog</h2><p>Practical perspectives on analytical work and building a career in data.</p></div><Link className={s.outline} href="/blog">Explore all articles ↗</Link></div>
        <div>{reading.map(article => <Link key={article.slug} href={"/blog/" + article.slug}><figure><Photo src={article.cover} alt={article.alt} sizes="(max-width: 670px) 90vw, 31vw" /></figure><small>{article.category}</small><h3>{article.title}</h3><p>{article.description}</p></Link>)}</div>
      </section>

      <section className={s.tuition} id="tuition"><header className={s.center}><h2>Invest in your next professional chapter.</h2><p>Understand the full cost and discuss a payment arrangement before you enroll.</p></header>
        <div className={s.priceGrid}><article><small>Single payment</small><h3>Upfront payment</h3><p>One payment before the program begins covers the full four-month tuition.</p><strong>{fee} <i>USD</i></strong><PaymentLink preference="upfront">Choose upfront payment</PaymentLink></article>
          <article><small>Payment planning</small><h3>Flexible payments</h3><p>Flexible payment arrangements may be available. Speak with admissions to discuss the options applicable to your enrollment.</p><PaymentLink preference="discuss">Discuss payment options</PaymentLink></article>
          <article><small>Before you pay</small><h3>Your total cost</h3><p>Ask for the payment dates, taxes, currency-conversion charges, and processing fees that apply. The enrollment agreement confirms the total in writing.</p><a href="#enrollment">View enrollment terms ↓</a></article></div>
        <details className={s.inclusions}><summary>What’s included in your program</summary><ul>{["Four months of structured online learning", "Live technical instruction", "Practical exercises and learning materials", "Project development and feedback", "AI-assisted analysis", "Professional portfolio development", "Resume, LinkedIn, and GitHub guidance", "Interview preparation and job-search guidance", "A certificate upon meeting completion requirements"].map(item => <li key={item}>{item}</li>)}</ul></details>
      </section>
      <aside className={s.enrollment} id="enrollment"><div><h3>Know what to expect before you enroll.</h3><p>Confirm the learning commitment, cost, and program requirements with admissions.</p><Link href="/policies/terms">View enrollment terms ↗</Link></div>
        <ol><li><b>Schedule.</b> Confirm the start date, time zone, live classes, and independent work.</li><li><b>Payments and tools.</b> Get the payment dates, total cost, and required subscriptions in writing.</li><li><b>Changes and refunds.</b> Ask about deferrals, availability, cancellation, and the <Link href="/policies/refunds">refund policy</Link>.</li><li><b>Completion and support.</b> Review the project requirements for a certificate and which career services your cohort offers. Employers make hiring decisions.</li></ol></aside>
      <section className={s.consult} id="admissions"><div><h2>Considering a career in data?<br />Let’s talk about your next step.</h2>
        <p>Tell us about your background and what you’d like to achieve. An advisor can help you decide whether the program fits your goals.</p>
        <ul><li>Curriculum, projects, and live class times</li><li>Portfolio development and career preparation</li><li>Tuition and available payment arrangements</li></ul>
        <img src="/assets/programs/doodle-reading-side.webp" alt="" /></div><AdmissionsForm countries={countries} initialProgram={program.name} /></section>
      <section className={s.faq} id="program-faq"><div className={s.sectionTitle}><h2>Program FAQ</h2><Link className={s.outline} href="/resources/faq">All FAQs ↗</Link></div>
        {faqs.map(([question, answer]) => <details key={question}><summary>{question}<i aria-hidden="true" /></summary><p>{answer}</p></details>)}<p className={s.faqEnd}>Still have questions? <a href="#admissions">Speak with admissions →</a></p></section>
      <RelatedPrograms currentId={program.id} />
    </div>
    <AdmissionsStrip />
  </main>;
}
