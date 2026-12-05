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
};

export function AdmissionsPanel({
  title = "Your future is worth a conversation.",
  lead = "Tell us what you’d like to do next. An admissions advisor can help you choose a program and plan how to fit it into your week.",
  topics = ["Choosing a program", "Projects and live classes", "Tuition and payment options", "Career support"],
  initialProgram, offerGuide, className = "",
}: PanelProps) {
  return <section id="admissions" className={`${s.plate} ${className}`} aria-labelledby="admissions-title">
      <div className={s.pitch}>
        <h2 id="admissions-title">{title}</h2>
        <p className={s.pitchLead}>{lead}</p>
        <ul>{topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
      </div>
      <AdmissionsForm countries={countries} initialProgram={initialProgram} offerGuide={offerGuide} />
  </section>;
}

export function AdmissionsCTA() {
  return <div className={s.wash}><AdmissionsPanel /></div>;
}
