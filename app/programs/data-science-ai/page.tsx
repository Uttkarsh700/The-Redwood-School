import Image from "next/image";
import Link from "next/link";
import { AdmissionsForm } from "@/components/ui/admissions-form";
import { countries } from "@/lib/data/admissions";
import { RelatedPrograms } from "../related-programs";
import { articles } from "@/lib/data/blog";
import { scienceProgram as program } from "@/lib/data/science-program";
import { AdmissionsStrip } from "../data-analytics-ai/admissions-strip";
import { PaymentLink } from "../data-analytics-ai/payment-link";
import { faqs, modules, projects, roles } from "./content";
import { GuideLink } from "./guide-link";
import s from "../data-analytics-ai/program.module.css";
import v from "./science.module.css";

export const metadata = {
  title: program.name + " Program | The Redwood School",
  description: "Develop practical skills in Python, statistics, machine learning, deep learning, and applied AI through Redwood’s seven-to-eight-month live online program.",
  openGraph: {
    title: program.name + " at The Redwood School",
    description: "Start with programming and statistical foundations, build predictive models, and develop intelligent applications through live instruction and professional projects.",
    type: "website",
  },
};

const fee = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(program.tuition);
const certificate = "/assets/programs/science-completion-preview.svg";
const employers = ["Google", "Microsoft", "Amazon", "Meta", "Adobe", "NVIDIA", "IBM", "Accenture"];
const toolkit = [
  ["Python", "/assets/experience/logos/python.svg"], ["SQL", "/assets/experience/logos/postgresql.svg"],
  ["scikit-learn", ""], ["PyTorch", ""], ["Jupyter", ""], ["Hugging Face", ""],
];
const reading = articles.filter(article => ["test-a-forecast-on-the-future", "ship-a-notebook-someone-can-run", "test-what-your-assistant-retrieves"].includes(article.slug));
const applications = [
  ["Finance & fintech", "Which transactions deserve a closer look?", "Investigate unusual transaction patterns. Compare the cost of missing a case with the time it takes to review a false alarm."],
  ["Healthcare & insurance", "What factors influence future costs?", "Fit a regression model to public or synthetic insurance data. Break down its largest errors and check which groups the model represents poorly."],
  ["Retail & customer intelligence", "Which customers are likely to leave?", "Build features from customer activity before a cutoff date. Compare retention risks and explain when a team could reasonably act on them."],
];

function Photo({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return <Image src={src} alt={alt} fill sizes={sizes} />;
}

export default function DataScienceProgram() {
  return <main className={s.page}>
    <div className={s.shell}>
      <section id="program-intro" className={`${s.hero} ${v.hero}`} aria-labelledby="science-title">
        <div className={s.heroPhoto}><Image src="/assets/experience/code-review.jpg" alt="Two developers studying code together at a workstation in natural light" fill sizes="(max-width: 670px) 93vw, (max-width: 1200px) 40vw, 445px" preload /></div>
        <div className={s.heroText}>
          <div className={s.tags}><span>For beginners</span><span>Live online</span><span>Project-based learning</span></div>
          <h1 id="science-title">Data Science &amp; Artificial Intelligence</h1>
          <p>Learn to build a model, find where it fails, and turn it into an application someone can use. Start with Python and statistics, then work through machine learning, neural networks, and applied AI.</p>
          <div className={s.actions}><a className={s.black} href="#admissions">Book a call ↗</a><GuideLink /></div>
          <small className={s.note}>Start from the foundations. No previous programming experience required.</small>
        </div>
      </section>
      <div className={s.toolRibbon}><span>Inside the toolkit</span>{toolkit.map(([name, icon]) => <b key={name}>{icon && <img src={icon} alt="" />}{name}</b>)}</div>

      <section id="overview" className={s.overview}>
        <h2>From understanding data to building intelligent systems.</h2>
        <p className={s.blurb}>Start by asking what a dataset can tell you. Learn to predict an outcome, test it against observations your model has never seen, and explain when someone can trust the result.</p>
        <dl className={s.metrics}>
          <div><dt>Program duration</dt><dd>{program.duration}</dd></div>
          <div><dt>Start with Python fundamentals</dt><dd>Beginner-friendly</dd></div>
          <div><dt>Upfront tuition in USD<br /><a href="#tuition">View payment options →</a></dt><dd>{fee}</dd></div>
        </dl>
        <h3>What you’ll learn to do</h3>
        <ul className={s.triad}>
          <li><i aria-hidden="true">Σ</i><b>Understand complex data</b>Use Python, SQL, and statistics to find patterns and check which ones hold up.</li>
          <li><i aria-hidden="true">ƒ</i><b>Build and evaluate models</b>Train a baseline, compare alternatives, and investigate the predictions they miss.</li>
          <li><i aria-hidden="true">↗</i><b>Create intelligent applications</b>Give a model an interface and document how to run, test, and use it.</li>
        </ul>
      </section>

      <section className={s.feature} aria-labelledby="churn-heading">
        <h2 id="churn-heading">A customer stopped buying.<br /><em>Could your model have predicted it?</em></h2>
        <div className={s.scenario}>
          <p>Imagine you run a subscription service. Activity has slowed on one account. Is this the start of a cancellation or simply a quiet week?</p>
          <p>Build a training set from past accounts using only what was known at the time. Compare a classifier with a simple rule, then inspect the customers each approach missed.</p>
          <figure><div className={s.scenarioPhoto}><Photo src="/assets/experience/pair-programming.jpg" alt="Two people tracing a line of code on a laptop screen" sizes="(max-width: 670px) 85vw, 50vw" /></div>
            <figcaption className={v.annotation}><small>Fictional customer record</small><strong>Churn score · 0.82</strong>A flag for review based on activity, tenure, and service use.</figcaption>
          </figure>
        </div>
        <div className={s.subsection}><h3>Where these skills can take you.</h3>
          <div className={s.roles}>{roles.map(role => <article key={role.name}><h4>{role.name}</h4><p>{role.description}</p><small>{role.skills}</small></article>)}</div>
          <p className={s.note}>Entry requirements vary. Some AI and machine learning engineering roles require additional software engineering experience or advanced qualifications.</p>
        </div>
        <div className={s.subsection}><h3>What can a data scientist earn?</h3>
          <p className={s.intro}>U.S. data scientists earned a median annual wage of $120,230 in May 2025. The chart shows how pay varied across the occupation nationwide.</p>
          <dl className={`${s.payChart} ${v.wages}`} aria-label="United States data scientist annual wages, May 2025">
            <div><dt>10th percentile</dt><dd>$67,240</dd></div><div><dt>Median</dt><dd>$120,230</dd></div><div><dt>90th percentile</dt><dd>$199,130</dd></div>
          </dl>
          <div className={v.market}><p><b>35%</b> projected employment growth, 2025–2035</p><p><b>24,800</b> projected openings per year, on average</p></div>
          <p className={s.note}>These national statistics describe the occupation. Individual earnings depend on location, qualifications, experience, and employer. Redwood graduate earnings and current vacancies are separate measures.</p>
          <a className={s.cite} href="https://www.bls.gov/ooh/math/data-scientists.htm">U.S. Bureau of Labor Statistics · Data Scientists ↗</a>
        </div>
      </section>

      <section id="projects" className={`${s.profile} ${v.portfolio}`}>
        <h2>Build a portfolio that shows how you think.</h2>
        <p className={v.projectIntro}>Explore project briefs using public or synthetic data. Your cohort syllabus will confirm the projects you’ll complete.</p>
        <div className={v.projects}>{projects.map(project => <details key={project.title}><summary><span><small>{project.area}</small><b>{project.title}</b></span><i aria-hidden="true" /></summary>
          <p>{project.description}</p><p><strong>Tools</strong> {project.tools}</p></details>)}</div>
        <p className={v.deliverables}><strong>What you can share</strong> A reproducible notebook, documented experiments, an evaluation report, a GitHub repository, and a capstone presentation.</p>
      </section>

      <section className={s.timeline}><div className={s.widePhoto}><Photo src="/assets/story/prototype.webp" alt="Two colleagues studying technical work together" sizes="(max-width: 1200px) 92vw, 1080px" /></div>
        <div><h2>From your first line of Python to your first intelligent application.</h2><ol>
          <li><strong>Understand the problem</strong>Define the question, inspect the data, and decide what a useful answer would look like.</li>
          <li><strong>Experiment and evaluate</strong>Train alternatives, inspect errors, and keep a record of what changed.</li>
          <li><strong>Build something usable</strong>Give someone else a working interface, the code, and clear instructions.</li>
        </ol></div>
      </section>
      <section className={s.companies}><h2>Learn alongside professionals from companies around the world.</h2>
        <ul>{employers.map(name => <li key={name}><img src={"/assets/companies/" + name.toLowerCase() + ".svg"} width="25" height="25" alt="" />{name}</li>)}</ul>
      </section>

      <section id="curriculum" className={s.curriculum}>
        <header className={s.center}><h2>The Data Science &amp; Artificial Intelligence curriculum.</h2><p>Twelve modules across seven to eight months. Each stage adds something to the same set of skills, from reading your first dataset to presenting an application.</p></header>
        <div className={s.units}>{modules.map(unit => <details key={unit.title}><summary><span><b>{unit.title}</b><small>{unit.month}</small></span><i aria-hidden="true" /></summary>
          <div><p>{unit.lesson}</p><p><strong>Tools</strong> {unit.tools}</p><p><strong>What you’ll build</strong> {unit.work}</p></div></details>)}</div>
        <div className={s.syllabus}><div><h3>A closer look at what you’ll learn.</h3><p>Ask admissions for the program guide, including the learning sequence and project expectations. The detailed syllabus is in preparation.</p><GuideLink /><small className={s.note}>{program.name} · Program guide request</small></div>
          <div className={s.syllabusArt}><Photo src="/assets/story/notebook.jpg" alt="Working notes and a laptop laid out on a project table" sizes="(max-width: 670px) 85vw, 35vw" /></div></div>
        <div className={s.docs}><h3>Tools behind modern data science and AI.</h3><p className={s.blurb}>Use SQL and pandas to prepare data, scikit-learn to compare models, and PyTorch to train neural networks. Work in Jupyter and GitHub, then package your capstone with FastAPI.</p>
          <div><a href="https://scikit-learn.org/stable/"><strong>scikit-learn ↗</strong><span>Training and evaluation</span></a><a href="https://docs.pytorch.org/docs/stable/index.html"><strong>PyTorch ↗</strong><span>Neural networks</span></a><a href="https://huggingface.co/docs/transformers/"><strong>Transformers ↗</strong><span>Language and vision models</span></a></div></div>
      </section>

      <section id="support" className={s.support}><header className={s.center}><h2>Technical learning, with people you can <mark>turn to.</mark></h2><p>Bring your notebook, the result you expected, and the one you got. An instructor can help you decide what to investigate next.</p></header>
        <article className={s.supportCard}><h3>Understand the reasoning behind the code.</h3><p>Work through the mathematics in a live demonstration. Follow a prediction back to its inputs and ask why one variable carries so much weight.</p><Link className={s.outline} href="/#experience">Explore the learning experience ↗</Link>
          <div className={s.reviewVisual}><img src="/assets/programs/doodle-sitting.webp" alt="" /><div><span>Notebook review</span><strong>“When was this feature recorded?”</strong><small>Check whether it was available before the outcome.</small></div></div></article>
        <article className={s.supportCard}><h3>Experiment. Make mistakes. Improve your models.</h3><p>Keep a simple baseline. Change one thing, rerun the experiment, and compare the errors on the same held-out examples.</p><a className={s.outline} href="#projects">See what you’ll build ↑</a>
          <div className={s.pipeline}><span><small>Fit</small>Train a baseline</span><b aria-hidden="true">→</b><span><small>Test</small>Inspect errors</span><b aria-hidden="true">→</b><span><small>Refine</small>Try a change</span></div></article>
        <article id="career-support" className={s.supportCard}><h3>Walk into an interview with work you can explain.</h3><p>Practice describing the model you chose, the tradeoffs you made, and the evidence you would want before putting it into use.</p>
          <details className={s.inlineDetails}><summary>Explore career support</summary><ul><li>Organize your notebooks and experiments into a readable GitHub portfolio.</li><li>Connect resume and LinkedIn entries to specific technical decisions.</li><li>Rehearse project walkthroughs and technical interview questions.</li><li>Discuss suitable roles and build a job-search plan with your advisor.</li></ul></details><img src="/assets/programs/doodle-strolling.webp" className={s.drawing} alt="" /></article>
      </section>

      <section id="certificate" className={s.certificate}><header className={s.center}><h2>A Redwood certificate that accompanies your work.</h2><p>Complete the required learning activities and project assessments, then share your certificate alongside your technical portfolio.</p></header>
        <figure><a href={certificate}><Image src={certificate} alt="Sample Redwood Certificate of Completion for Data Science & Artificial Intelligence" width={1448} height={1086} unoptimized /></a>
          <figcaption><a className={s.outline} href={certificate}>View sample certificate ↗</a><p>A school-issued credential recognizing successful completion of this program.</p></figcaption></figure>
      </section>

      <section className={s.paths}><header className={s.center}><h2>Where would you put a model to work?</h2><p>Your previous experience can help you recognize which predictions would make a difference.</p></header>
        <div className={s.pathGrid}>{applications.map(([area, title, example]) => <article key={area}><small>{area}</small><h3>{title}</h3><details className={s.inlineDetails}><summary>Explore the application</summary><p>{example}</p></details></article>)}</div>
        <aside className={s.interview}><p>Think like a data scientist</p><h3>“Your model achieves 98% accuracy. Would you trust it?”</h3><p>Before you answer, find out how often the outcome occurs.</p>
          <details className={s.inlineDetails}><summary>Work through the answer</summary><p>Suppose two out of every hundred transactions are fraudulent. A model that clears every transaction gets 98 right and misses both cases that matter. Inspect recall, false alarms, and the cost of each mistake on unseen transactions.</p></details></aside>
      </section>
      <section className={s.reading}><div className={s.sectionTitle}><div><h2>From the Redwood Blog</h2><p>Field notes on testing a model, sharing an experiment, and checking an AI answer.</p></div><Link className={s.outline} href="/blog">Explore all articles ↗</Link></div>
        <div>{reading.map(article => <Link key={article.slug} href={"/blog/" + article.slug}><figure><Photo src={article.cover} alt={article.alt} sizes="(max-width: 670px) 32vw, 31vw" /></figure><small>{article.category}</small><h3>{article.title}</h3><p>{article.description}</p></Link>)}</div></section>

      <section id="tuition" className={s.tuition}><header className={s.center}><h2>Plan for the full cost of your program.</h2><p>Review tuition, timing, and what your enrollment covers before you commit.</p></header>
        <div className={s.priceGrid}>
          <article><small>Single payment</small><h3>Upfront tuition</h3><p>Tuition for the full seven-to-eight-month program.</p><strong>{fee} <i>USD</i></strong><PaymentLink preference="upfront">Choose upfront payment</PaymentLink></article>
          <article><small>Payment planning</small><h3>Spread the cost</h3><p>Ask admissions whether a payment schedule is available for your cohort, and what would be due at each step.</p><PaymentLink preference="discuss">Discuss payment options</PaymentLink></article>
          <article><small>Before enrollment</small><h3>Know your total</h3><p>Review dates, applicable charges, currency conversion, and any software or compute costs in writing.</p><a className={s.outline} href="#enrollment">Review enrollment details ↓</a></article>
        </div>
        <details className={s.inclusions}><summary>What’s included in your program</summary><ul>{["Live technical instruction", "Structured exercises in Python and statistics", "Machine learning and deep learning projects", "Technical guidance and project feedback", "Professional portfolio and capstone development", "Resume, GitHub, LinkedIn, and interview preparation", "A certificate upon meeting completion requirements"].map(item => <li key={item}>{item}</li>)}</ul></details>
      </section>
      <aside className={s.enrollment} id="enrollment"><div><h3>Before you enroll.</h3><p>Ask admissions to walk you through the agreement and answer questions about your cohort.</p><Link href="/policies/terms">View enrollment terms ↗</Link></div>
        <ol><li>Confirm the live schedule, time zone, and independent study commitment.</li><li>Review laptop requirements, cloud notebooks, subscriptions, and any charges.</li><li>Check the payment schedule, deferral options, and <Link href="/policies/refunds">refund policy</Link>.</li><li>Confirm capstone assessment, certificate requirements, and available career services.</li></ol></aside>
      <section id="admissions" className={s.consult}><div><h2>Considering a career in data science?</h2><p>Talk through the mathematics, see what the projects involve, and find out how the schedule fits your working week.</p><ul><li>Discuss your starting point and career interests</li><li>Request the program guide</li><li>Review tuition and cohort availability</li></ul><img src="/assets/programs/doodle-reading-side.webp" alt="" /></div>
        <AdmissionsForm countries={countries} initialProgram={program.name} offerGuide /></section>
      <section id="program-faq" className={s.faq}><div className={s.sectionTitle}><h2>Program FAQ</h2><Link className={s.outline} href="/resources/faq">All FAQs ↗</Link></div>
        {faqs.map(item => <details key={item.question}><summary>{item.question}<i aria-hidden="true" /></summary><p>{item.answer}</p></details>)}<p className={s.faqEnd}>Still have questions? <a href="#admissions">Speak with admissions →</a></p></section>
      <RelatedPrograms currentId={program.id} />
    </div>
    <AdmissionsStrip name={program.name} duration={program.duration} />
  </main>;
}
