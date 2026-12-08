import { contactEmail, enquiriesEmail, socialProfiles } from "@/lib/data/contact";
import s from "./closing.module.css";

export function FooterContact() {
  return <section className={s.footerContact} aria-label="Contact & Support">
    <h2>Contact &amp; Support</h2>
    <dl>
      <div><dt>General enquiries</dt><dd><a className={s.supportEmail} href={`mailto:${enquiriesEmail}`}>{enquiriesEmail}</a></dd></div>
      <div><dt>Support</dt><dd><a className={s.supportEmail} href={`mailto:${contactEmail}`}>{contactEmail}</a></dd></div>
    </dl>
    <ul aria-label="Social media">
      {socialProfiles.map(({ id, name, url }) => {
        const icon = <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false">
          <use href={`/assets/footer-socials.svg#${id}`} />
        </svg>;
        return <li key={id}>{url?.startsWith("https://")
          ? <a className={s.socialIcon} href={url} aria-label={name}>{icon}</a>
          : <span className={s.socialIcon} role="img" aria-label={name}>{icon}</span>}
        </li>;
      })}
    </ul>
  </section>;
}
