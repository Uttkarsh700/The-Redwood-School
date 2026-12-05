import Image from "next/image";
import Link from "next/link";
import { AdmissionsForm } from "@/components/ui/admissions-form";
import { countries } from "@/lib/data/admissions";
import { articles } from "@/lib/data/blog";
import { engineeringProgram as program } from "@/lib/data/programs";
import { RelatedPrograms } from "../related-programs";
import { RequestTrace, SupportDesk } from "./engineering-demo";
import { AdmissionsStrip } from "../data-analytics-ai/admissions-strip";
import { PaymentLink } from "../data-analytics-ai/payment-link";
import { GuideLink } from "../data-science-ai/guide-link";
import { faqs, modules, projects, roles } from "./content";
import s from "../data-analytics-ai/program.module.css";
import v from "./engineering.module.css";

export const metadata = {
  title: program.name + " Program | The Redwood School",
  description: "Build intelligent applications with LLMs, RAG, AI agents, APIs, evaluation, and modern software engineering through Redwood’s six-month live online Applied AI Engineering program.",
  openGraph: {
    title: program.name + " at The Redwood School",
    description: "Develop practical engineering skills in language models, knowledge retrieval, agent workflows, evaluation, and application development.",
    type: "website",
  },
};

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const certificate = "/assets/programs/engineering-completion-preview.svg";
const employers = ["Google", "Microsoft", "Amazon", "Meta", "Adobe", "NVIDIA", "IBM", "Accenture"];
const reading = articles.filter(article => ["test-what-your-assistant-retrieves", "teach-an-assistant-when-to-ask", "time-a-request-end-to-end"].includes(article.slug));
const applications = [
  ["Enterprise knowledge", "How do you make thousands of documents useful?", "Index a document collection with version and access metadata. Retrieve a relevant passage, cite it in the answer, and flag cases where the source material is ambiguous."],
  ["Operations and support", "Which tasks should an agent perform?", "Have the application classify a ticket and prepare a suggested action. Require a reviewer when a change is costly, sensitive, or difficult to undo."],
  ["Software products", "How do you add AI to an existing product?", "Wrap a narrow feature in a typed API. Validate the result, measure time to first response, and preserve a useful fallback if the model is unavailable."],
];

function EngineeringCase() {
  return <section className={s.feature} aria-labelledby="system-heading">
    <div className={v.caseGrid}>
      <div className={v.caseCopy}><h2 id="system-heading">Behind a support&nbsp;answer.</h2>
        <p>Someone asks if they can use a personal laptop at work. Before a model drafts a reply, your application needs to know who’s asking and which policy they can read.</p>
        <p>Follow the request from the API to the line in the handbook that settles the question.</p>
        <a href="#projects">Open the support desk <span aria-hidden="true">↓</span></a>
      </div>
      <RequestTrace />
    </div>
    <div className={s.subsection}><h3>Where applied AI fits in an engineering team.</h3><p className={s.intro}>One team may need someone to build a retrieval service. Another may need someone to integrate that service into an existing product. These roles use different parts of the same toolkit.</p>
      <div className={s.roles}>{roles.map(role => <article key={role.name}><h4>{role.name}</h4><p>{role.description}</p><small>{role.skills}</small></article>)}</div>
      <p className={s.note}>Role requirements vary with the employer, your prior engineering experience, and the work you can demonstrate.</p>
    </div>
    <div className={s.subsection}><h3>What can a software developer earn?</h3><p className={s.intro}>Software development is a related U.S. occupation. Its national wage distribution gives a reference point for people bringing AI into software roles.</p>
      <dl className={`${s.payChart} ${v.wages}`} aria-label="U.S. software developer annual wages, May 2025">
        <div><dt>10th percentile</dt><dd>$82,460</dd></div><div><dt>Median</dt><dd>$135,980</dd></div><div><dt>90th percentile</dt><dd>$214,670</dd></div>
      </dl>
      <p className={s.outlook}><strong>10%</strong> projected employment growth for U.S. software developers, 2025–2035.</p>
      <p className={s.note}>This benchmark covers the broader software developer occupation. Applied AI titles, starting salaries, and Redwood graduate earnings can differ.</p>
      <a className={s.cite} href="https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm">U.S. Bureau of Labor Statistics · May 2025 wages ↗</a>
    </div>
  </section>;
}

function Portfolio() {
  return <section id="projects" className={s.profile}>
    <div className={v.portfolioLead}>
      <div><small className={v.technicalLabel}>Engineering capstone</small><h2>An internal support desk.</h2>
        <p>Build one place for a team to ask questions of its handbook. Open a request to see what the desk can resolve from a source and what needs a human decision.</p>
      </div>
      <SupportDesk />
    </div>
    <div className={v.projectHeading}><h3>What you could build.</h3><p>Explore seven proposed briefs. Your cohort guide will confirm the assessed projects and capstone requirements.</p></div>
    <div className={v.projectList}>{projects.map(project => <details key={project.title}><summary><span><small>{project.area}</small><b>{project.title}</b></span><i aria-hidden="true" /></summary>
      <p>{project.description}</p><p><strong>Tools</strong> {project.tools}</p></details>)}</div>
    <p className={v.artifacts}><strong>Portfolio deliverables</strong> A documented GitHub repository, system diagram, API reference, evaluation cases and results, deployment instructions, and a demonstration you can walk through in an interview.</p>
  </section>;
}

function Curriculum() {
  return <section id="curriculum" className={s.curriculum}>
    <header className={s.center}><h2>The Applied AI Engineering curriculum.</h2><p>Twelve modules across six months. Start with a model call, give the application access to knowledge and tools, and finish with a system another engineer can run and evaluate.</p></header>
    <div className={s.units}>{modules.map(unit => <details key={unit.title}><summary><span><b>{unit.title}</b><small>{unit.month}</small></span><i aria-hidden="true" /></summary>
      <div><p>{unit.lesson}</p><p><strong>Tools</strong> {unit.tools}</p><p><strong>What you’ll build</strong> {unit.work}</p></div></details>)}</div>
    <div className={s.syllabus}><div><h3>Take a closer look at the engineering journey.</h3><p>Request the program guide to discuss the stack, prerequisites, and project expectations with admissions. The full syllabus is in preparation.</p><GuideLink /><small className={s.note}>Applied AI Engineering · Program guide request</small></div>
      <div className={s.syllabusArt}><Image src="/assets/experience/workstation-still.jpg" alt="A laptop open to application code on a developer’s desk" fill sizes="(max-width:670px) 86vw, 36vw" /></div></div>
    <div className={s.docs}><h3>The engineering stack.</h3><p className={s.blurb}>Use Python and Pydantic for application logic, PostgreSQL for storage and retrieval, and FastAPI and Docker to serve the result. Trace the complete request to check latency, quality, and cost.</p>
      <div><a href="https://docs.langchain.com/oss/python/langgraph/overview"><strong>LangGraph ↗</strong><span>State and workflow orchestration</span></a><a href="https://modelcontextprotocol.io/"><strong>Model Context Protocol ↗</strong><span>Tools and resources</span></a><a href="https://fastapi.tiangolo.com/"><strong>FastAPI ↗</strong><span>Service interfaces</span></a></div>
    </div>
  </section>;
}

export default function AppliedEngineeringPage() {
  return <main className={s.page}><div className={s.shell}>
    <section id="program-intro" className={`${s.hero} ${v.hero}`} aria-labelledby="engineering-title">
      <div className={s.heroPhoto}><Image src="/assets/programs/applied-engineering-studio.webp" alt="An engineer reviewing application code at a workstation in daylight" fill sizes="(max-width:670px) 93vw, (max-width:1200px) 41vw, 465px" preload /></div>
      <div className={s.heroText}><div className={s.tags}><span>For tech professionals</span><span>Live online</span><span>Project-based engineering</span></div>
        <h1 id="engineering-title">Applied AI Engineering</h1><p>Build software that connects language models to documents, APIs, and tools. Learn how to test the answers, control what the system can do, and ship an application your team can maintain.</p>
        <div className={s.actions}><a href="#admissions" className={s.black}>Book a call ↗</a><GuideLink /></div><small className={s.note}>For developers and technology professionals with programming experience.</small>
      </div>
    </section>
    <div className={s.toolRibbon}><span>Inside the toolkit</span><b><img src="/assets/experience/logos/python.svg" alt="" />Python</b><b>LangChain</b><b>LangGraph</b><b>FastAPI</b><b>Hugging Face</b><b><img src="/assets/experience/logos/docker.svg" alt="" />Docker</b></div>
    <section id="overview" className={s.overview}><h2>Move beyond using AI.<br /> Learn to engineer it.</h2><p className={s.blurb}>A model call is one part of a product. Work on the rest of the request, from the data a user may access to what they see when a service fails.</p>
      <dl className={s.metrics}><div><dt>Live online program</dt><dd>{program.duration}</dd></div><div><dt>Programming experience recommended</dt><dd>Technical background</dd></div><div><dt>Upfront tuition in USD<br /><a href="#tuition">View payment options →</a></dt><dd>{usd.format(program.tuition)}</dd></div></dl>
      <h3>What you’ll learn to do</h3><ul className={s.triad}>
        <li><i aria-hidden="true">⌘</i><b>Build AI applications</b>Connect a model to a knowledge base, an API, and a useful interface.</li>
        <li><i aria-hidden="true">⑂</i><b>Design agent workflows</b>Define which tools an agent can call, when it stops, and who approves an action.</li>
        <li><i aria-hidden="true">✓</i><b>Engineer for reliability</b>Test outputs, trace failures, and measure the cost of each request.</li>
      </ul>
      <details className={v.prerequisites}><summary>Is this program right for my background?</summary><p>It’s designed for developers, engineers, data practitioners, and technical product professionals. You should be comfortable writing and debugging Python, using Git, and reading basic REST API and database code. Prior AI application experience is optional.</p><Link href="/#programs">Compare Redwood programs →</Link></details>
    </section>
    <EngineeringCase />
    <Portfolio />
    <section className={s.timeline}><div className={s.widePhoto}><Image src="/assets/story/review.webp" alt="Two colleagues reviewing technical work together on a large screen" fill sizes="(max-width:1200px) 92vw,1080px" /></div><div><h2>From a working prototype to a system you can hand over.</h2><ol>
      <li><strong>Understand the system</strong>Define the users, information sources, tools, and limits of the application.</li><li><strong>Build and test</strong>Connect one path end to end. Test the happy path and the cases where it should decline.</li><li><strong>Prepare it for real use</strong>Package the service, document dependencies, and explain how to diagnose a failed request.</li>
    </ol></div></section>
    <section className={s.companies}><h2>Learn alongside professionals from companies around the world.</h2><ul>{employers.map(name => <li key={name}><img src={"/assets/companies/" + name.toLowerCase() + ".svg"} width="25" height="25" alt="" />{name}</li>)}</ul></section>
    <Curriculum />
    <section id="support" className={s.support}><header className={s.center}><h2>Build with people who can <mark>review your work.</mark></h2><p>Bring a design decision, an unexpected trace, or a failing test. Use live instruction and project feedback to decide what to change.</p></header>
      <article className={s.supportCard}><h3>Understand the decisions behind the architecture.</h3><p>Discuss when a search index helps, when a conventional function is enough, and where a person should make the final decision.</p><Link className={s.outline} href="/#experience">Explore the learning experience ↗</Link>
        <div className={s.reviewVisual}><img src="/assets/programs/doodle-sitting.webp" alt="" /><div><span>Architecture review</span><strong>“What evidence did the model actually receive?”</strong><small>Inspect the retrieved passage before editing the prompt.</small></div></div></article>
      <article className={s.supportCard}><h3>Build, evaluate, and improve.</h3><p>Keep a set of reference questions. Compare two retrieval strategies on those same cases, then show where the change helped and where it introduced a regression.</p><a className={s.outline} href="#projects">See what you’ll build ↑</a>
        <div className={s.pipeline}><span><small>Build</small>Baseline</span><b aria-hidden="true">→</b><span><small>Evaluate</small>Test cases</span><b aria-hidden="true">→</b><span><small>Refine</small>Compare</span></div></article>
      <article id="career-support" className={s.supportCard}><h3>Explain the systems you’ve built.</h3><p>Use your repository, architecture diagram, and evaluation results to walk an interviewer through a technical decision you made.</p><details className={s.inlineDetails}><summary>Explore engineering career support</summary><ul><li>Shape an engineering portfolio and document the GitHub handoff.</li><li>Connect resume and LinkedIn entries to work you can demonstrate.</li><li>Practice technical interviews and AI system design discussions.</li><li>Plan applications around your experience and the requirements of each role.</li></ul></details><img className={s.drawing} src="/assets/programs/doodle-strolling.webp" alt="" /></article>
    </section>
    <section className={s.certificate} id="certificate"><header className={s.center}><h2>A Redwood certificate to accompany your engineering portfolio.</h2><p>Earn your Certificate of Completion by meeting the program’s learning and project-assessment requirements.</p></header><figure>
      <a href={certificate}><Image src={certificate} alt="Sample Redwood Certificate of Completion for Applied AI Engineering" width={1448} height={1086} unoptimized /></a>
      <figcaption><a className={s.outline} href={certificate}>View sample certificate ↗</a><p>Share the school-issued credential with the repository and system demonstration behind it.</p></figcaption></figure></section>
    <section className={s.paths}><header className={s.center}><h2>Where would you use this architecture?</h2><p>The requirements change from one team to another. The reasoning carries across.</p></header>
      <div className={s.pathGrid}>{applications.map(([area, title, description]) => <article key={area}><small>{area}</small><h3>{title}</h3><details className={s.inlineDetails}><summary>Explore the application</summary><p>{description}</p></details></article>)}</div>
      <aside className={s.interview}><p>Think like an AI engineer</p><h3>“Your assistant gives the wrong answer. Where would you start debugging?”</h3><p>Follow one failed request from its source material to the response.</p><details className={s.inlineDetails}><summary>Work through the answer</summary><p>Check the indexed document and the retrieved passage first. Inspect what reached the model, what its tools returned, and which validation step accepted the answer. Save the example as a regression test and rerun it after the fix.</p></details></aside>
      <details className={v.prerequisites}><summary>Four principles to use in a design review</summary><ul><li>Ground the answer in a source the user can inspect.</li><li>Limit each tool to the work it needs to do.</li><li>Evaluate changes against repeatable cases.</li><li>Leave clear tests, traces, and handoff notes for the next engineer.</li></ul></details>
    </section>
    <section className={s.reading}><div className={s.sectionTitle}><div><h2>From the Redwood Blog</h2><p>Read about retrieval, human review, and the path a request takes through an AI application.</p></div><Link href="/blog" className={s.outline}>Explore all articles ↗</Link></div>
      <div>{reading.map(article => <Link key={article.slug} href={"/blog/" + article.slug}><figure><Image src={article.cover} alt={article.alt} fill sizes="(max-width:670px) 32vw,31vw" /></figure><small>{article.category}</small><h3>{article.title}</h3><p>{article.description}</p></Link>)}</div></section>
    <section id="tuition" className={s.tuition}><header className={s.center}><h2>Plan your engineering program tuition.</h2><p>Review the complete cost, timing, and learning commitments with admissions.</p></header>
      <div className={s.priceGrid}>
        <article><small>Single payment</small><h3>Upfront tuition</h3><p>Tuition for all six months of Applied AI Engineering.</p><strong>{usd.format(program.tuition)} <i>USD</i></strong><PaymentLink preference="upfront">Choose upfront payment</PaymentLink></article>
        <article><small>Payment planning</small><h3>Flexible arrangements</h3><p>Ask which payment schedules are available for your cohort. Review the amount and due date of each payment before enrolling.</p><PaymentLink preference="discuss">Discuss payment options</PaymentLink></article>
        <article><small>Before enrollment</small><h3>Your total cost</h3><p>Confirm applicable charges, currency conversion, and any external model API or cloud usage in writing.</p><a className={s.outline} href="#enrollment">Review enrollment terms ↓</a></article>
      </div>
      <details className={s.inclusions}><summary>What’s included in your program</summary><ul>{["Six months of structured learning", "Live technical instruction", "Practical LLM, retrieval, and agent workflow exercises", "Engineering project review", "Capstone and portfolio development", "Interview and career preparation", "Completion certificate upon meeting requirements"].map(item => <li key={item}>{item}</li>)}</ul></details>
    </section>
    <aside className={s.enrollment} id="enrollment"><div><h3>Before you enroll.</h3><p>Discuss your technical readiness, cohort schedule, and the terms that apply to you.</p><Link href="/policies/terms">Read the enrollment terms ↗</Link>
      <details className={s.inlineDetails}><summary>What you’ll need to get started</summary><p>Bring a development computer, reliable internet, and familiarity with Python and Git. Ask admissions about Docker support, local tools, model API access, cloud alternatives, and paid usage.</p></details></div>
      <ol><li>Confirm class times, independent work, and access to learning resources.</li><li>Review payment dates, external services, taxes, and applicable charges.</li><li>Ask about deferrals, cohort transfers, and the <Link href="/policies/refunds">refund policy</Link>.</li><li>Discuss project ownership, what work you may publish, assessment requirements, and career support.</li></ol></aside>
    <section id="admissions" className={s.consult}><div><h2>What would you like to build with AI?</h2><p>Tell admissions about your engineering background. Discuss whether the program fits the systems you want to build and the time you can commit.</p><ul><li>Technical prerequisites and live classes</li><li>Engineering projects and capstone expectations</li><li>Tuition, tools, and cohort availability</li></ul><img src="/assets/programs/doodle-reading-side.webp" alt="" /></div>
      <AdmissionsForm countries={countries} initialProgram={program.name} offerGuide /></section>
    <section id="program-faq" className={s.faq}><div className={s.sectionTitle}><h2>Program FAQ</h2><Link className={s.outline} href="/resources/faq">All FAQs ↗</Link></div>{faqs.map(item => <details key={item.question}><summary>{item.question}<i aria-hidden="true" /></summary><p>{item.answer}</p></details>)}<p className={s.faqEnd}>Still have a technical or enrollment question? <a href="#admissions">Speak with admissions →</a></p></section>
    <RelatedPrograms currentId={program.id} />
  </div><AdmissionsStrip name={program.name} duration={program.duration} /></main>;
}
