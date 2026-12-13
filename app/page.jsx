import GradientBlobCard from "@/components/ui/gradient-bold-card";
import SalaryGrowthCard from "@/components/ui/salary-growth-card";
import { AnalyticsBento } from "@/components/ui/analytics-bento";
import { ProgramsSection } from "@/components/ui/programs-section";
import { RedwoodExperience } from "@/components/ui/redwood-experience";
import { ProjectShowcase } from "@/components/ui/project-showcase";
import { GlobalNetwork } from "@/components/ui/global-network";
import { OurStory } from "@/components/ui/our-story";
import { AdmissionsCTA } from "@/components/ui/admissions-cta";
import { ResourceCards } from "@/components/ui/resource-cards";
import { FAQSection } from "@/components/ui/faq-section";
import styles from "./hero.module.css";
import { PageSchema } from "@/components/search-schema";
import { home, metadataFor } from "@/lib/seo";

export const metadata = metadataFor(home);

const trend = "M1 54 L8 52 13 50 17 51 22 49 28 49 33 47 38 47 43 44 49 44 54 42 59 41 64 38 69 36 74 36 79 32 83 31 89 27 94 26 99 22 104 21 109 18 114 18 118 19 123 15 128 10 133 8 138 3 143 1";
const bits = "00101101   001   10010110   01100101";

function Hero() {
  return (
    <section className={styles.hero} aria-label="The Redwood School">
      <h1>Build your future<br />in tech.</h1>
      <p>
        Learn data analytics, data science and AI<br className={styles.desktopBreak} />{" "}
        through hands-on projects and expert guidance.
      </p>
      <div className={styles.artwork}>
        <GradientBlobCard className={styles.projectsCard}>
          <h2>Build hands-on projects</h2>
          <div className={styles.binary} aria-hidden="true">
            {[0, 8, 17, 5].map((offset) => {
              const row = bits.slice(offset) + bits.slice(0, offset) + "   ";
              return <span key={offset}>{row.repeat(2)}</span>;
            })}
          </div>
          <p>Ship production-grade systems for your portfolio.</p>
        </GradientBlobCard>
        <GradientBlobCard className={styles.aiCard}>
          <h2>Grow your AI career</h2>
          <svg className={styles.graph} viewBox="0 0 144 56" fill="none" aria-hidden="true">
            <path d="M.5 1h143M.5 12h143M.5 23h143M.5 34h143M.5 45h143M.5 55h143M.5 1v54M36 1v54M72 1v54M108 1v54M143.5 1v54" stroke="currentColor" strokeOpacity=".08" strokeWidth=".6" />
            <path d={trend} stroke="currentColor" strokeOpacity=".17" strokeWidth=".9" />
            <path className={styles.trace} d={trend} pathLength="100" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
          </svg>
          <p>Build the skills to take on your next AI role.</p>
        </GradientBlobCard>
      </div>
      <SalaryGrowthCard />
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <link rel="preload" as="image" href="/assets/rings.webp" fetchPriority="high" />
      <PageSchema page={home} />
      <div className={styles.heroFrame}><Hero /></div>
      <AnalyticsBento />
      <ProgramsSection />
      <RedwoodExperience />
      <ProjectShowcase />
      <GlobalNetwork />
      <OurStory />
      <AdmissionsCTA homepage />
      <ResourceCards />
      <FAQSection />
    </main>
  );
}
