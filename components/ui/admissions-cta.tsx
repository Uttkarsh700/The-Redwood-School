import { AdmissionsForm } from "./admissions-form";
import { countries } from "@/lib/data/admissions";
import s from "./closing.module.css";

export function AdmissionsCTA() {
  return <section id="admissions" className={s.wash} aria-labelledby="admissions-title">
    <div className={s.plate}>
      <div className={s.pitch}>
        <p className={s.label}><i aria-hidden="true" />Your next chapter</p>
        <h2 id="admissions-title">Your future is worth a conversation.</h2>
        <p className={s.pitchLead}>Whether you’re starting from scratch or ready to take your technical skills further, we’ll help you explore the right learning path for your ambitions.</p>
        <ul><li>The right program for your goals</li><li>Curriculum and learning experience</li><li>Tuition and payment options</li><li>Your next career move</li></ul>
        <p className={s.assurance}>No pressure. No commitment. Just a conversation about your future.</p>
      </div><AdmissionsForm countries={countries} />
    </div>
  </section>;
}
