import Image from "next/image";
import { AdmissionsForm } from "./admissions-form";
import { countries } from "@/lib/data/admissions";
import s from "./closing.module.css";

type PanelProps = {
  title?: string;
  lead?: string;
  topics?: string[];
  initialProgram?: string;
  offerGuide?: boolean;
  className?: string;
  homepage?: boolean;
};

function HomepagePitch() {
  return <div className={s.homePitch}>
    <div className={s.homeArtwork} aria-hidden="true">
      <Image src="/assets/admissions-architecture.png" alt="" width={1199} height={1312}
        sizes="(max-width: 680px) 95vw, (max-width: 1485px) 47vw, 690px" />
    </div>
    <p className={s.homeEyebrow}>THE REDWOOD SCHOOL / ADMISSIONS</p>
    <div className={s.homeMessage}>
      <h2 id="admissions-title">Engineer your next chapter.</h2>
      <p>Explore your path in Data and AI. Connect with our admissions team to find the right program for your ambitions.</p>
    </div>
    <p className={s.homeStatement}>Built for what comes next.</p>
  </div>;
}

export function AdmissionsPanel({
  title = "Your future is worth a conversation.",
  lead = "Tell us what you’d like to do next. An admissions advisor can help you choose a program and plan how to fit it into your week.",
  topics = ["Choosing a program", "Projects and live classes", "Tuition and payment options", "Career support"],
  initialProgram, offerGuide, className = "", homepage = false,
}: PanelProps) {
  return <section id="admissions" className={`${s.plate} ${className}`} aria-labelledby="admissions-title">
      {homepage ? <HomepagePitch /> : <div className={s.pitch}>
        <h2 id="admissions-title">{title}</h2>
        <p className={s.pitchLead}>{lead}</p>
        <ul>{topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
      </div>}
      <AdmissionsForm countries={countries} initialProgram={initialProgram} offerGuide={offerGuide} />
  </section>;
}

export function AdmissionsCTA({ homepage = false }: { homepage?: boolean }) {
  return <div className={s.wash}><AdmissionsPanel homepage={homepage} /></div>;
}
