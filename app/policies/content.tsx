import type { ReactNode } from "react";
import Link from "next/link";
import { legalDetails as details, type DocumentId } from "@/lib/data/legal";
import { CookieSettings } from "@/components/ui/cookie-settings";
import { measurementId } from "@/lib/analytics-consent";
import s from "@/components/legal/legal.module.css";

type ContactField = "entity" | "privacyEmail" | "supportEmail" | "legalEmail" | "billingEmail" | "careerEmail" | "contact" | "address";

function Contacts({ fields }: { fields: [string, ContactField][] }) {
  const available = fields.filter(([, key]) => details[key]);
  return <address className={s.contact}>
    <strong>The Redwood School</strong>
    {available.length > 0 && <dl>{available.map(([label, key]) =>
      <div key={key}><dt>{label}</dt><dd>{key.endsWith("Email")
        ? <a href={`mailto:${details[key]}`}>{details[key]}</a> : details[key]}</dd></div>)}</dl>}
    {!available.some(([, key]) => key.endsWith("Email")) && <Link href="/#admissions">Contact admissions</Link>}
  </address>;
}

type Policy = {
  information: string;
  sections: { title: string; nested?: boolean; body: ReactNode }[];
};

export const policies: Record<DocumentId, Policy> = {
  "privacy-policy": {
    information: "Your privacy is an important part of your experience at Redwood. This Privacy Policy explains how we handle personal information throughout your interactions with our educational services, technology and learning community.",
    sections: [
      { title: "1. Introduction", body: <>
        <p>The Redwood School is a technology-focused professional education platform offering learning programs in data analytics, data science, artificial intelligence and applied AI engineering.</p>
        <p>This Privacy Policy describes how The Redwood School collects, uses, processes, stores and protects personal information when individuals interact with our websites, educational programs, digital platforms and associated services.</p>
        {details.entity && <p>The Redwood School is operated by {details.entity}.</p>}
        <p>References to “Redwood,” “The Redwood School,” “we,” “us” and “our” refer to the organization responsible for providing these services.</p>
      </> },
      { title: "2. Scope of this policy", body: <>
        <p>This policy applies to website visitors, prospective students, enrolled learners, graduates, instructors, mentors and individuals interacting with our services.</p>
        <p>It covers:</p>
        <ul>
          <li>Websites and associated digital platforms.</li>
          <li>Program applications and admissions.</li>
          <li>Student accounts and learning management systems.</li>
          <li>Live classes and recorded sessions.</li>
          <li>Assignments, assessments and projects.</li>
          <li>Career development services.</li>
          <li>Payments and enrollment administration.</li>
          <li>Marketing and support communications.</li>
        </ul>
      </> },
      { title: "3. Information we collect", body: <>
        <p>Depending on your interaction with Redwood, we may collect the following information.</p>
      </> },
      { title: "Personal and contact information", nested: true, body: <>
        <ul>
          <li>Full name.</li>
          <li>Email address.</li>
          <li>Telephone number.</li>
          <li>Country and region of residence.</li>
          <li>Time zone.</li>
          <li>Account and profile information.</li>
          <li>Communication preferences.</li>
        </ul>
      </> },
      { title: "Educational and professional information", nested: true, body: <>
        <ul>
          <li>Educational qualifications.</li>
          <li>Employment history.</li>
          <li>Professional experience.</li>
          <li>Technical skills.</li>
          <li>Career objectives.</li>
          <li>Resume and portfolio information.</li>
          <li>Professional networking profiles voluntarily provided.</li>
        </ul>
      </> },
      { title: "Learning information", nested: true, body: <>
        <ul>
          <li>Attendance records.</li>
          <li>Academic progress.</li>
          <li>Assignment submissions.</li>
          <li>Assessment results.</li>
          <li>Project files.</li>
          <li>Instructor and mentor feedback.</li>
          <li>Learning platform interactions.</li>
          <li>Support communications.</li>
        </ul>
      </> },
      { title: "Payment information", nested: true, body: <>
        <ul>
          <li>Billing details.</li>
          <li>Transaction references.</li>
          <li>Payment status.</li>
          <li>Invoice information.</li>
          <li>Installment arrangements.</li>
          <li>Refund records.</li>
        </ul>
        <p>Where payments are processed directly by third-party payment providers, their handling of payment information is subject to their applicable privacy policies.</p>
      </> },
      { title: "Technical information", nested: true, body: <>
        <ul>
          <li>IP address.</li>
          <li>Browser and device information.</li>
          <li>Operating system.</li>
          <li>Website interaction activity.</li>
          <li>Session information.</li>
          <li>Approximate location.</li>
          <li>Technical error and performance logs.</li>
        </ul>
      </> },
      { title: "4. How we collect information", body: <>
        <p>We may collect information directly from you, automatically through our digital platforms, or from authorized third-party service providers.</p>
        <p>Information may be collected when you submit an application, register an account, purchase a program, participate in classes, complete assignments, contact our team or interact with our website.</p>
      </> },
      { title: "5. How we use information", body: <>
        <p>We use personal information to:</p>
        <ul>
          <li>Process applications and enrollment.</li>
          <li>Deliver educational programs.</li>
          <li>Provide access to learning platforms.</li>
          <li>Manage academic progress.</li>
          <li>Facilitate instructor and mentor interactions.</li>
          <li>Administer payments and refunds.</li>
          <li>Provide student and career support.</li>
          <li>Improve educational resources.</li>
          <li>Maintain platform functionality and security.</li>
          <li>Communicate important service updates.</li>
          <li>Prevent fraud and unauthorized activity.</li>
          <li>Fulfill applicable legal obligations.</li>
        </ul>
      </> },
      { title: "6. Legal grounds for processing", body: <>
        <p>Where applicable, personal information may be processed based on consent, contractual necessity, compliance with legal obligations, legitimate interests recognized by applicable law, or other lawful grounds.</p>
        <p>Where processing relies on consent, individuals may withdraw that consent through available preference controls or by contacting Redwood.</p>
      </> },
      { title: "7. Live classes and recordings", body: <>
        <p>Redwood may record educational sessions to support learning, academic review and access to missed lessons.</p>
        <p>Recordings may include participant names, voices, video feeds, shared screens, presentations and classroom discussions.</p>
        <p>Participants will receive appropriate recording notices, and consent will be obtained where required.</p>
        <p>Access to recordings is subject to applicable enrollment arrangements and authorization controls.</p>
        <p>Students must not independently record, reproduce or distribute sessions containing other participants without appropriate permission.</p>
        <p>Redwood will obtain appropriate authorization before using identifiable student recordings for promotional purposes.</p>
      </> },
      { title: "8. Artificial intelligence and learning technologies", body: <>
        <p>Redwood may incorporate artificial intelligence and automated technologies into educational delivery, technical assistance, learning recommendations, project feedback and administrative processes.</p>
        <p>Students may also interact with third-party AI tools as part of their coursework.</p>
        <p>Users should not submit confidential information, passwords, proprietary source code, sensitive personal information or unauthorized third-party data to AI tools.</p>
        <p>Any use of identifiable student information for AI model training must be separately evaluated and disclosed, with appropriate authorization obtained where required.</p>
        <p>Individuals may exercise applicable rights concerning automated decision-making.</p>
      </> },
      { title: "9. Sharing personal information", body: <>
        <p>We may share relevant information with:</p>
        <ul>
          <li>Authorized instructors and mentors.</li>
          <li>Academic and administrative personnel.</li>
          <li>Learning technology providers.</li>
          <li>Cloud infrastructure providers.</li>
          <li>Payment processing services.</li>
          <li>Communication and video conferencing providers.</li>
          <li>Authorized career development partners.</li>
          <li>Professional advisers.</li>
          <li>Government or regulatory authorities where legally required.</li>
        </ul>
        <p>Information is shared for appropriate educational, operational, contractual or legal purposes.</p>
        <p>Where service providers process information on our behalf, appropriate contractual and organizational safeguards should apply.</p>
      </> },
      { title: "10. Cookies and analytics", body: <>
        <p>Our website may use cookies and similar technologies to maintain functionality, remember preferences, improve performance and understand website usage.</p>
        <p>Non-essential cookies are subject to applicable consent requirements.</p>
        <p>Users may manage their preferences through the <a href="#cookie-settings">Cookie Settings</a> interface.</p>
        <p>For further information, please review our <a href="#cookie-policy">Cookie Policy</a>.</p>
      </> },
      { title: "11. Communications and marketing", body: <>
        <p>Redwood may communicate with individuals regarding applications, enrollment, class schedules, academic announcements, payments, account security and educational opportunities.</p>
        <p>Promotional communications will be sent in accordance with applicable requirements.</p>
        <p>Users may unsubscribe from marketing communications using the available unsubscribe mechanism.</p>
        <p>Essential administrative and service-related communications may continue where necessary.</p>
      </> },
      { title: "12. International data transfers", body: <>
        <p>Redwood may serve learners in different countries and use technology providers operating internationally.</p>
        <p>Personal information may therefore be processed outside an individual's country of residence.</p>
        <p>Where required, appropriate safeguards and legally recognized transfer mechanisms will be implemented.</p>
      </> },
      { title: "13. Data retention", body: <>
        <p>Personal information is retained for as long as reasonably necessary to provide services, fulfill contractual obligations, maintain required records, resolve disputes and comply with applicable laws.</p>
        <p>Information that is no longer required will be deleted, anonymized or otherwise handled according to appropriate retention procedures.</p>
        <p>Specific retention periods depend on the type of information and applicable obligations.</p>
      </> },
      { title: "14. Information security", body: <>
        <p>Redwood aims to maintain appropriate technical and organizational measures to protect personal information against unauthorized access, alteration, disclosure, loss or misuse.</p>
        <p>These measures may include access restrictions, authentication, secure communications, appropriate encryption, monitoring and administrative controls.</p>
        <p>No internet-based service can guarantee absolute security.</p>
        <p>Suspected data incidents will be assessed and addressed in accordance with applicable obligations.</p>
      </> },
      { title: "15. Your privacy rights", body: <>
        <p>Depending on applicable law, individuals may have rights to:</p>
        <ul>
          <li>Access personal information.</li>
          <li>Correct inaccurate information.</li>
          <li>Request deletion.</li>
          <li>Restrict or object to certain processing.</li>
          <li>Obtain eligible information in a transferable format.</li>
          <li>Withdraw consent.</li>
          <li>Request grievance redressal.</li>
          <li>Nominate an authorized representative where permitted.</li>
          <li>Submit complaints to relevant authorities.</li>
        </ul>
        <p>Identity verification may be required before processing certain requests.</p>
      </> },
      { title: "16. Children's privacy", body: <>
        <p>Redwood's professional education programs are primarily intended for individuals aged 18 years and older.</p>
        <p>Enrollment of younger individuals, where permitted, requires appropriate parental or guardian authorization and legally required safeguards.</p>
      </> },
      { title: "17. Third-party services", body: <>
        <p>Our website and educational programs may include integrations with external platforms, professional networks, cloud services, AI tools and software providers.</p>
        <p>Independent third-party services may operate under their own privacy policies and terms.</p>
        <p>Redwood remains responsible for its own processing activities and applicable obligations relating to service providers acting on its behalf.</p>
      </> },
      { title: "18. Testimonials and student content", body: <>
        <p>Student photographs, testimonials, success stories, projects and professional achievements may be published only with appropriate permissions and in accordance with applicable law.</p>
        <p>Participation in promotional activities is separate from ordinary academic participation.</p>
      </> },
      { title: "19. Changes to this policy", body: <>
        <p>We may update this Privacy Policy to reflect changes in our services, technologies, operational practices or legal requirements.</p>
        <p>Updates will be published on this page. Additional notice or consent will be provided where required.</p>
      </> },
      { title: "20. Contact and grievance redressal", body: <>
        <p>For privacy inquiries, data requests or complaints, please contact:</p>
        <Contacts fields={[["Legal entity","entity"],["Privacy email","privacyEmail"],["Registered address","address"],["Grievance contact","contact"]]} />
      </> },
    ],
  },
  "terms-of-service": {
    information: "These Terms describe the conditions governing access to Redwood's educational services, learning platforms and professional development programs.",
    sections: [
      { title: "1. Introduction and acceptance", body: <>
        <p>These Terms of Service govern your access to The Redwood School's website, educational programs, digital resources, learning platforms and associated services.</p>
        {details.entity && <p>The Redwood School is operated by {details.entity}.</p>}
        <p>By accepting these Terms when registering, enrolling or purchasing a service, you agree to the applicable contractual conditions.</p>
        <p>Website use is also subject to the relevant provisions of these Terms, as permitted by applicable law.</p>
        <p>These Terms should be read together with our <a href="#privacy-policy">Privacy Policy</a>, <a href="#payment-policy">Tuition &amp; Payment Policy</a>, <a href="#refund-policy">Cancellation &amp; Refund Policy</a>, <a href="#code-of-conduct">Student Code of Conduct</a> and any applicable enrollment agreement.</p>
        <p>Nothing in these Terms limits mandatory consumer protections.</p>
      </> },
      { title: "2. About Redwood's services", body: <>
        <p>Redwood provides professional technology education through structured learning programs, practical projects, instructor-led sessions, mentorship and career development resources.</p>
        <p>Our programs are designed to help learners develop practical technical capabilities and professional confidence.</p>
        <p>Unless expressly stated and independently verified, Redwood programs do not constitute accredited university degrees or government-recognized academic qualifications.</p>
      </> },
      { title: "3. Description of programs", body: null },
      { title: "Data Analytics & AI", nested: true, body: <>
        <ul>
          <li>Designed for beginners.</li>
          <li>Expected duration: 4 months.</li>
          <li>Focus: Excel, SQL, Python, data visualization, business intelligence and applied AI tools.</li>
        </ul>
      </> },
      { title: "Data Science & Artificial Intelligence", nested: true, body: <>
        <ul>
          <li>Designed for beginners.</li>
          <li>Expected duration: 7–8 months.</li>
          <li>Focus: analytics foundations, statistics, machine learning, deep learning and applied artificial intelligence.</li>
        </ul>
      </> },
      { title: "Applied AI Engineering", nested: true, body: <>
        <ul>
          <li>Designed for technology professionals.</li>
          <li>Expected duration: 6 months.</li>
          <li>Focus: large language models, retrieval-augmented generation, AI agents, APIs, system integration and deployment.</li>
        </ul>
        <p>Program durations are indicative and may depend on the applicable schedule, learning requirements and individual progress.</p>
        <p>The specific services included in each program will be communicated before enrollment.</p>
      </> },
      { title: "4. Eligibility and enrollment", body: <>
        <p>Applicants must provide accurate and complete information during registration and enrollment.</p>
        <p>Certain programs may have technical prerequisites or admission requirements.</p>
        <p>Enrollment is confirmed upon completion of the applicable admission requirements and payment arrangements.</p>
        <p>Students must be legally capable of entering into the enrollment agreement or have appropriate guardian authorization where permitted.</p>
      </> },
      { title: "5. Student accounts", body: <>
        <p>Students are responsible for maintaining the confidentiality of their account credentials.</p>
        <p>Accounts are intended for individual use unless expressly authorized otherwise.</p>
        <p>Students must not:</p>
        <ul>
          <li>Share or sell account access.</li>
          <li>Impersonate another individual.</li>
          <li>Access another student's account without permission.</li>
          <li>Circumvent platform security.</li>
          <li>Provide false enrollment information.</li>
        </ul>
        <p>Suspected unauthorized access should be reported promptly.</p>
      </> },
      { title: "6. Educational delivery", body: <>
        <p>Programs may include live instruction, digital learning resources, recorded sessions, practical exercises, assessments, mentorship and project-based learning.</p>
        <p>The specific delivery format depends on the enrolled program.</p>
        <p>Redwood may make reasonable changes to instructors, schedules, tools and learning resources to maintain educational quality.</p>
        <p>Material changes affecting purchased services will be communicated appropriately, and applicable contractual and consumer remedies will remain available.</p>
      </> },
      { title: "7. Student responsibilities", body: <>
        <p>Students are expected to:</p>
        <ul>
          <li>Attend scheduled learning activities.</li>
          <li>Complete assignments and projects.</li>
          <li>Participate respectfully.</li>
          <li>Maintain appropriate communication.</li>
          <li>Follow academic integrity requirements.</li>
          <li>Use educational resources responsibly.</li>
          <li>Meet agreed payment obligations.</li>
          <li>Maintain suitable equipment and internet connectivity.</li>
        </ul>
        <p>Students must comply with the <a href="#code-of-conduct">Student Code of Conduct</a>.</p>
      </> },
      { title: "8. Tuition and payment", body: <>
        <p>Tuition amounts, currencies, applicable taxes, payment schedules and available installment options will be disclosed before purchase.</p>
        <p>Students are responsible for payments agreed upon during enrollment.</p>
        <p>Where an installment arrangement is available, the applicable payment schedule will form part of the enrollment agreement.</p>
        <p>Failure to make a scheduled payment may result in appropriate account restrictions following notice and a reasonable opportunity to resolve the issue, subject to applicable law.</p>
        <p>Refunds and cancellations are governed by the <a href="#refund-policy">Cancellation &amp; Refund Policy</a> and applicable enrollment conditions.</p>
      </> },
      { title: "9. Attendance, extensions and deferrals", body: <>
        <p>Students who cannot attend scheduled sessions should communicate with the appropriate Redwood representative.</p>
        <p>Availability of recordings, replacement sessions, extensions, batch transfers or temporary deferrals depends on program arrangements.</p>
        <p>Additional charges, if applicable, must be disclosed and accepted before the relevant arrangement is confirmed.</p>
      </> },
      { title: "10. Intellectual property", body: <>
        <p>Educational materials provided by Redwood or its authorized partners may be protected by intellectual property laws.</p>
        <p>These materials may include:</p>
        <ul>
          <li>Course content.</li>
          <li>Presentations.</li>
          <li>Class recordings.</li>
          <li>Assessments.</li>
          <li>Videos.</li>
          <li>Templates.</li>
          <li>Learning resources.</li>
          <li>Proprietary software.</li>
          <li>Branding and website content.</li>
        </ul>
        <p>Students receive a limited, non-transferable right to use authorized materials for their personal educational purposes during the applicable access period.</p>
        <p>Unauthorized resale, commercial distribution, reproduction or publication is prohibited, subject to rights provided by law.</p>
      </> },
      { title: "11. Ownership of student projects", body: <>
        <p>Students generally retain ownership of original work created by them, subject to third-party intellectual property rights and applicable project-specific agreements.</p>
        <p>By submitting work, students grant Redwood permission to access, store, review and assess that work for educational purposes.</p>
        <p>Separate permission is required for identifiable promotional publication where applicable.</p>
      </> },
      { title: "12. Artificial intelligence and academic integrity", body: <>
        <p>Students may use AI tools where permitted by the relevant assignment or project requirements.</p>
        <p>AI-generated content must not be misrepresented as independently produced work where disclosure is required.</p>
        <p>Students remain responsible for understanding, validating and appropriately attributing submitted work.</p>
      </> },
      { title: "13. Third-party technologies", body: <>
        <p>Educational activities may require the use of external software, cloud platforms, AI services, repositories or professional networking platforms.</p>
        <p>Such services may have independent terms, pricing, limitations and privacy practices.</p>
        <p>Material external costs required for participation should be disclosed before enrollment.</p>
      </> },
      { title: "14. Certificates of completion", body: <>
        <p>Eligible students may receive a certificate of completion upon satisfying the applicable program requirements.</p>
        <p>Completion criteria may include assessments, attendance, project submissions and other disclosed academic requirements.</p>
        <p>A Redwood certificate represents completion of the relevant educational program. It does not independently confer a university degree, professional license or government accreditation unless expressly verified.</p>
      </> },
      { title: "15. Career development", body: <>
        <p>Redwood may provide career development resources, professional guidance, portfolio support and interview preparation according to the purchased program.</p>
        <p>Employment decisions are made independently by employers.</p>
        <p>Redwood does not guarantee employment, salary increases, promotions, interviews, visas or particular professional outcomes unless a separate, expressly agreed and legally valid written guarantee applies.</p>
      </> },
      { title: "16. Acceptable use", body: <>
        <p>Users must not engage in unlawful activity, harassment, discrimination, fraud, unauthorized system access, distribution of malicious software, intellectual property infringement or misuse of other individuals' information.</p>
        <p>Violations may result in proportionate restrictions or disciplinary action.</p>
      </> },
      { title: "17. Suspension and termination", body: <>
        <p>Redwood may restrict or terminate access in response to serious misconduct, security concerns, material contractual breaches or unresolved payment issues.</p>
        <p>Where appropriate, students will receive notice and an opportunity to respond or remedy the issue.</p>
        <p>Immediate protective measures may be taken where necessary to address serious safety or security risks.</p>
        <p>Any financial consequences remain subject to applicable enrollment terms, refund requirements and consumer protection laws.</p>
      </> },
      { title: "18. Service availability", body: <>
        <p>We aim to provide reliable access to educational services.</p>
        <p>Temporary interruptions may occur due to maintenance, technical failures, connectivity problems or external provider issues.</p>
        <p>Redwood will take reasonable steps to address interruptions affecting contracted educational services.</p>
      </> },
      { title: "19. Limitation of liability", body: <>
        <p>To the extent permitted by applicable law, Redwood is not responsible for losses arising solely from independent employment decisions, unauthorized user conduct or external circumstances outside its reasonable control.</p>
        <p>Nothing in these Terms excludes liability that cannot lawfully be excluded, including applicable obligations concerning fraud, negligence, consumer rights and deficient services.</p>
      </> },
      { title: "20. Events outside reasonable control", body: <>
        <p>Educational delivery may be affected by events outside Redwood's reasonable control, including natural disasters, widespread internet disruptions, emergencies and governmental restrictions.</p>
        <p>Where such events occur, Redwood will communicate relevant changes and consider reasonable alternatives or remedies.</p>
      </> },
      { title: "21. Governing law and dispute resolution", body: <>
        {details.jurisdiction && <p>These Terms are subject to {details.jurisdiction}, without limiting mandatory protections available in a student's jurisdiction.</p>}
        <p>Users are encouraged to contact Redwood to resolve concerns informally.</p>
        <p>Where an issue cannot be resolved, individuals retain their rights to pursue available legal remedies, consumer grievance mechanisms and competent authorities.</p>
      </> },
      { title: "22. Changes to these Terms", body: <>
        <p>Redwood may update these Terms from time to time.</p>
        <p>Material contractual changes will not automatically override previously agreed enrollment conditions without appropriate notice, authorization and compliance with applicable law.</p>
      </> },
      { title: "23. Contact information", body: <>
        <p>The Redwood School</p>
        <Contacts fields={[["Legal entity","entity"],["Support","supportEmail"],["Legal inquiries","legalEmail"],["Registered address","address"]]} />
      </> },
    ],
  },
  "cookie-policy": {
    information: "Cookies help us provide a secure, functional and personalized website experience. You can manage eligible cookie preferences at any time.",
    sections: [
      { title: "1. About this Cookie Policy", body: <>
        <p>This Cookie Policy explains how The Redwood School uses cookies and similar technologies when you visit our websites and digital platforms.</p>
        <p>It should be read together with our <a href="#privacy-policy">Privacy Policy</a>.</p>
      </> },
      { title: "2. What are cookies?", body: <>
        <p>Cookies are small data files placed on your device when you access a website.</p>
        <p>They may help websites remember preferences, maintain sessions, provide functionality, understand usage and support security.</p>
        <p>Similar technologies may include local storage, pixels, tags and device identifiers.</p>
      </> },
      { title: "3. Types of cookies", body: null },
      { title: "Strictly necessary cookies", nested: true, body: <>
        <p>These technologies support essential website functions, such as authentication, security, session management and consent preferences.</p>
        <p>They cannot be disabled through our preference center where necessary for the requested website functionality.</p>
      </> },
      { title: "Functional cookies", nested: true, body: <>
        <p>These technologies may remember preferences such as language, regional settings and personalized website configurations.</p>
        <p>Disabling them may affect certain optional features.</p>
      </> },
      { title: "Analytics cookies", nested: true, body: <>
        <p>These technologies help us understand website usage, navigation behavior and technical performance.</p>
        <p>Where consent is required, analytics technologies will remain disabled until appropriate consent has been provided.</p>
      </> },
      { title: "Marketing cookies", nested: true, body: <>
        <p>Where used, these technologies may support advertising measurement, campaign attribution and relevant promotional communications.</p>
        <p>They will only be activated in accordance with applicable consent requirements.</p>
      </> },
      { title: "4. First-party and third-party cookies", body: <>
        <p>First-party cookies are associated with Redwood's website.</p>
        <p>Third-party cookies may be associated with external services integrated into the website.</p>
        <p>Third-party services may include analytics providers, embedded media, authentication services and advertising platforms where actually deployed.</p>
      </> },
      { title: "5. How long cookies remain on your device", body: <>
        <p>Session cookies generally expire when the relevant browser session ends.</p>
        <p>Persistent cookies remain until their specified expiration date or until they are removed.</p>
        <p>Actual retention periods depend on the individual technology and its configuration.</p>
      </> },
      { title: "6. Cookie inventory", body: <>
        <table aria-label="Website cookie inventory">
          <thead><tr><th>Cookie name</th><th>Provider</th><th>Category</th><th>Purpose</th><th>Expiration period</th></tr></thead>
          <tbody><tr><td colSpan={5}>The public website currently sets no tracking cookies.</td></tr></tbody>
        </table>
      </> },
      { title: "7. Managing cookie preferences", body: <>
        <p><a href="#cookie-settings">Cookie Settings</a> shows the current settings for this website. There are currently no optional cookies to accept or reject.</p>
        <p>Browser settings may also allow users to delete or restrict cookies.</p>
      </> },
      { title: "8. Third-party content", body: <>
        <p>Embedded videos, external widgets and other third-party resources may use independent tracking technologies.</p>
        <p>Where these technologies require consent, they must not activate before the relevant consent is obtained.</p>
      </> },
      { title: "9. Updates to this policy", body: <>
        <p>We may update this policy to reflect changes in our website, tracking technologies or applicable requirements.</p>
      </> },
      { title: "10. Contact information", body: <>
        <p>For questions concerning cookies or website privacy, {details.privacyEmail ? <a href={`mailto:${details.privacyEmail}`}>contact the privacy team</a> : <Link href="/#admissions">contact admissions</Link>}.</p>
        <a href="#cookie-settings">Manage Cookie Preferences</a>
      </> },
    ],
  },
  "cookie-settings": {
    information: "Review the cookie settings for The Redwood School website.",
    sections: [
      { title: "Your privacy preferences", body: <>
        <p>You can review the settings at any time.</p>
        <CookieSettings label="Manage Cookie Preferences" className={s.textButton} />
      </> },
      { title: "Strictly necessary cookies", body: <>
        <p><strong>Always active</strong></p>
        <p>Required technologies cannot be disabled through this interface when needed to provide the requested service.</p>
      </> },
      { title: "Preference management", body: <>
        <p>{measurementId ? "You can allow or decline optional Google Analytics cookies in Manage Cookie Preferences." : "This website currently uses no optional advertising or analytics cookies."} If you open an external booking service, its own cookie preferences apply there.</p>
        <p>Read the <a href="#privacy-policy">Privacy Policy</a> and <a href="#cookie-policy">Cookie Policy</a>.</p>
      </> },
    ],
  },
  "payment-policy": {
    information: "Redwood is committed to transparent tuition arrangements. Students should understand the total cost and applicable payment obligations before confirming enrollment.",
    sections: [
      { title: "1. Tuition fees", body: <>
        <p>Tuition fees depend on the selected program, enrollment arrangements and applicable offers.</p>
        <p>The total tuition amount, currency, applicable taxes and mandatory charges will be disclosed before purchase.</p>
      </> },
      { title: "2. Program pricing", body: <>
        <p>Redwood offers professional education programs in:</p>
        <ul>
          <li>Data Analytics &amp; AI.</li>
          <li>Data Science &amp; Artificial Intelligence.</li>
          <li>Applied AI Engineering.</li>
        </ul>
        <p>Current tuition information is available on the respective program pages or through the admissions team.</p>
        <p>Individual enrollment agreements must identify the actual agreed tuition amount.</p>
      </> },
      { title: "3. Upfront payment", body: <>
        <p>Students may pay their full program tuition before commencing their educational program where this payment option is offered.</p>
        <p>Any applicable upfront payment discount will be disclosed before enrollment.</p>
      </> },
      { title: "4. Installment payments", body: <>
        <p>Where available, Redwood may allow students to pay tuition through scheduled installments.</p>
        <p>The applicable arrangement must disclose:</p>
        <ul>
          <li>Total tuition.</li>
          <li>Initial payment.</li>
          <li>Number of installments.</li>
          <li>Installment amounts.</li>
          <li>Payment due dates.</li>
          <li>Applicable taxes.</li>
          <li>Any separately agreed charges.</li>
        </ul>
        <p>Students will receive the applicable payment schedule before confirming enrollment.</p>
      </> },
      { title: "5. Discounts and promotional offers", body: <>
        <p>Redwood may provide limited-time discounts, scholarships or promotional offers.</p>
        <p>Eligibility, validity periods and applicable restrictions will be disclosed with the relevant offer.</p>
        <p>Promotional claims must accurately reflect the actual pricing arrangement.</p>
      </> },
      { title: "6. Payment processing", body: <>
        <p>Payments may be processed through authorized payment providers.</p>
        <p>Payment confirmation and applicable receipts or invoices will be issued according to the relevant transaction arrangements.</p>
        <p>Students should only use verified Redwood payment channels.</p>
      </> },
      { title: "7. Late or unsuccessful payments", body: <>
        <p>If a scheduled payment is unsuccessful or overdue, Redwood may contact the student to resolve the issue.</p>
        <p>Continued non-payment may result in proportionate access restrictions following appropriate notice.</p>
        <p>Any late charges must be expressly disclosed, agreed and legally permitted.</p>
      </> },
      { title: "8. Taxes and currency conversion", body: <>
        <p>Applicable taxes and mandatory charges will be disclosed before purchase.</p>
        <p>Students making international payments may incur independent bank or currency conversion charges.</p>
      </> },
      { title: "9. External educational expenses", body: <>
        <p>Some learning activities may involve third-party software subscriptions, cloud resources, examination fees or other external expenses.</p>
        <p>Any mandatory additional expense should be disclosed before enrollment.</p>
        <p>Optional expenses remain subject to the student's independent decision.</p>
      </> },
      { title: "10. Changes to tuition", body: <>
        <p>Redwood may revise tuition prices for future enrollments.</p>
        <p>Price changes will not automatically alter a previously agreed enrollment price.</p>
      </> },
      { title: "11. Payment disputes", body: <>
        <p>Students should contact Redwood regarding incorrect charges, duplicate transactions or billing concerns.</p>
        <p>Nothing in this policy restricts applicable rights to dispute unauthorized payments or seek consumer remedies.</p>
      </> },
      { title: "12. Refunds and cancellations", body: <>
        <p>Refund eligibility and withdrawal arrangements are described in the <a href="#refund-policy">Cancellation &amp; Refund Policy</a>.</p>
      </> },
      { title: "13. Contact information", body: <>
        <Contacts fields={[["Billing inquiries","billingEmail"],["General support","supportEmail"]]} />
      </> },
    ],
  },
  "refund-policy": {
    information: "We understand that personal circumstances can change. This policy explains the process for withdrawing from a Redwood program and requesting an eligible refund.",
    sections: [
      { title: "1. Scope", body: <>
        <p>This policy applies to tuition payments and educational services purchased directly from The Redwood School.</p>
        <p>Refund eligibility is determined by the applicable enrollment agreement, this policy and mandatory consumer protection requirements.</p>
      </> },
      { title: "2. Cancellation before program commencement", body: <>
        <p>Students who wish to cancel before their scheduled program start date may submit a written cancellation request.</p>
        <p>Applicable refund amounts and any legally permissible deductions must be clearly disclosed before enrollment.</p>
        <p>Where mandatory cancellation rights apply, those rights will take precedence.</p>
      </> },
      { title: "3. Withdrawal after program commencement", body: <>
        <p>Students may request withdrawal after commencing a program.</p>
        <p>Refund eligibility will be assessed according to the applicable disclosed refund schedule, educational services already delivered and mandatory legal requirements.</p>
        <p>Redwood will provide a clear explanation of any applicable refund calculation.</p>
      </> },
      { title: "4. Refund eligibility schedule", body: <>
        {details.refundSchedule && details.refundSchedule.split("\n").filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}
        <p>The complete refund schedule must be available to students before payment.</p>
      </> },
      { title: "5. Installment payment cancellations", body: <>
        <p>Students enrolled through installment arrangements may request withdrawal using the same cancellation process.</p>
        <p>Outstanding payment obligations and eligible refunds will be calculated according to the disclosed enrollment terms, services delivered and applicable law.</p>
        <p>Cancellation of an educational program does not necessarily cancel a separate third-party financing agreement. Where financing is involved, the relevant contractual terms and legal obligations must be considered.</p>
      </> },
      { title: "6. Program cancellation by Redwood", body: <>
        <p>If Redwood cancels a program or cannot provide a material part of the purchased educational services, affected students will be informed.</p>
        <p>Depending on the circumstances, available remedies may include:</p>
        <ul>
          <li>Alternative batch arrangements.</li>
          <li>Rescheduled educational services.</li>
          <li>Transfer to a suitable program with student agreement.</li>
          <li>An appropriate refund.</li>
        </ul>
        <p>Students retain all mandatory rights concerning services not provided or materially deficient services.</p>
      </> },
      { title: "7. Deferrals and batch transfers", body: <>
        <p>Students experiencing scheduling difficulties may request a temporary deferral or batch transfer.</p>
        <p>Approval depends on program availability and applicable arrangements.</p>
        <p>Any charges or financial consequences must be disclosed before a transfer or deferral is accepted.</p>
      </> },
      { title: "8. Requesting a refund", body: <>
        <p>Students may submit a written request to {details.supportEmail ? <a href={`mailto:${details.supportEmail}`}>{details.supportEmail}</a> : "the support contact in their enrollment agreement"} containing:</p>
        <ul>
          <li>Full name.</li>
          <li>Registered email address.</li>
          <li>Enrolled program.</li>
          <li>Transaction reference.</li>
          <li>Date of enrollment.</li>
          <li>Requested withdrawal date.</li>
        </ul>
        <p>Providing a reason for withdrawal is optional unless information is reasonably required to assess a specific request.</p>
      </> },
      { title: "9. Refund assessment and processing", body: <>
        <p>Redwood will review requests within the applicable legal and disclosed contractual timeframes.</p>
        <p>Approved refunds will ordinarily be returned through the original payment method where practicable.</p>
        <p>Processing times may depend on the payment provider and applicable requirements.</p>
        <p>Students will receive information regarding the refund decision and applicable calculation.</p>
      </> },
      { title: "10. Disputes and exceptional circumstances", body: <>
        <p>Students may raise concerns about refund decisions through Redwood's designated grievance contact.</p>
        <p>Exceptional circumstances may be reviewed individually without limiting mandatory consumer protections.</p>
      </> },
      { title: "11. Employment outcomes", body: <>
        <p>Redwood does not offer an employment-based tuition refund guarantee unless a separate written guarantee has been expressly provided.</p>
        <p>This provision does not limit remedies for misleading representations, unfulfilled contractual commitments or deficient educational services.</p>
      </> },
      { title: "12. Contact information", body: <>
        <Contacts fields={[["Refund requests","supportEmail"],["Billing inquiries","billingEmail"],["Grievance contact","contact"]]} />
      </> },
    ],
  },
  "code-of-conduct": {
    information: "Redwood is built around curiosity, collaboration, integrity and professional growth. Every member of our learning community contributes to creating a respectful educational environment.",
    sections: [
      { title: "1. Purpose", body: <>
        <p>The Student Code of Conduct establishes expectations for individuals participating in Redwood's programs, digital platforms and community activities.</p>
        <p>These standards apply to interactions with students, instructors, mentors, staff and external partners.</p>
      </> },
      { title: "2. Respect and professionalism", body: <>
        <p>Students are expected to communicate respectfully and professionally.</p>
        <p>Harassment, bullying, intimidation, discrimination, threats and abusive behavior are not acceptable.</p>
        <p>Differences in experience, background and technical ability must be treated respectfully.</p>
      </> },
      { title: "3. Academic integrity", body: <>
        <p>Students are expected to submit authentic work and accurately represent their contributions.</p>
        <p>Academic misconduct may include:</p>
        <ul>
          <li>Plagiarism.</li>
          <li>Unauthorized collaboration.</li>
          <li>Misrepresentation of project ownership.</li>
          <li>Cheating during assessments.</li>
          <li>Fabricating results.</li>
          <li>Submitting another individual's work as one's own.</li>
          <li>Misrepresenting AI-generated work where disclosure is required.</li>
        </ul>
        <p>Appropriate collaboration and authorized use of learning resources are encouraged.</p>
      </> },
      { title: "4. Responsible use of artificial intelligence", body: <>
        <p>AI tools may be used where permitted by program and assignment requirements.</p>
        <p>Students should understand and validate AI-generated outputs before submission.</p>
        <p>The use of AI does not remove responsibility for accuracy, originality, security or appropriate attribution.</p>
      </> },
      { title: "5. Classroom participation", body: <>
        <p>Students are encouraged to attend scheduled sessions, participate constructively and respect the learning experience of others.</p>
        <p>Disruptive behavior, intentional interruption and repeated inappropriate communication may result in corrective action.</p>
      </> },
      { title: "6. Responsible technology use", body: <>
        <p>Students must not use Redwood's platforms to:</p>
        <ul>
          <li>Access unauthorized systems.</li>
          <li>Distribute malicious software.</li>
          <li>Compromise platform security.</li>
          <li>Collect private information without authorization.</li>
          <li>Engage in unauthorized surveillance.</li>
          <li>Distribute unlawful or harmful content.</li>
        </ul>
      </> },
      { title: "7. Privacy and confidentiality", body: <>
        <p>Students must respect the privacy of instructors, mentors and fellow learners.</p>
        <p>Personal communications, class recordings, private information and confidential materials must not be distributed without appropriate authorization.</p>
      </> },
      { title: "8. Intellectual property", body: <>
        <p>Students must respect Redwood's intellectual property and the rights of third-party content creators.</p>
        <p>Educational resources must not be resold or commercially distributed without authorization.</p>
      </> },
      { title: "9. Professional representation", body: <>
        <p>Students must accurately represent their qualifications, achievements, certificates and association with Redwood.</p>
        <p>Students must not claim employment, official representation or qualifications that have not been granted.</p>
      </> },
      { title: "10. Community participation", body: <>
        <p>Students are encouraged to ask questions, exchange knowledge, support fellow learners and contribute positively to the community.</p>
        <p>Disagreements should be addressed constructively and without personal attacks.</p>
      </> },
      { title: "11. Reporting concerns", body: <>
        <p>Individuals may report suspected misconduct, harassment, discrimination or security concerns to Redwood's support or designated grievance team.</p>
        <p>Reports will be handled with appropriate discretion and reasonable procedural fairness.</p>
        <p>Retaliation against individuals who raise concerns in good faith is not acceptable.</p>
      </> },
      { title: "12. Disciplinary measures", body: <>
        <p>Depending on the nature and seriousness of misconduct, appropriate actions may include:</p>
        <ul>
          <li>Informal guidance.</li>
          <li>Written warnings.</li>
          <li>Academic reassessment.</li>
          <li>Temporary access restrictions.</li>
          <li>Removal from community activities.</li>
          <li>Suspension.</li>
          <li>Termination of enrollment in serious cases.</li>
        </ul>
        <p>Students will ordinarily receive an opportunity to respond to material allegations.</p>
        <p>Immediate protective measures may be necessary in serious safety or security situations.</p>
      </> },
      { title: "13. Review and appeal", body: <>
        <p>Students may request a review of disciplinary decisions through the designated Redwood grievance contact.</p>
        <p>Financial consequences remain subject to applicable enrollment conditions and consumer protection requirements.</p>
      </> },
      { title: "14. Contact information", body: <>
        <Contacts fields={[["Student support","supportEmail"],["Conduct and grievance inquiries","contact"]]} />
      </> },
    ],
  },
  "career-services-disclaimer": {
    information: "Redwood helps learners develop practical capabilities and prepare for professional opportunities. Career development is a collaborative process that depends on individual effort, experience and external employment conditions.",
    sections: [
      { title: "1. Purpose of career services", body: <>
        <p>The Redwood School aims to help learners develop relevant technical skills, practical experience and professional readiness.</p>
        <p>Career development services are designed to complement educational programs and support students in navigating technology-related career opportunities.</p>
      </> },
      { title: "2. Available career support", body: <>
        <p>Depending on the enrolled program and applicable arrangements, career development support may include:</p>
        <ul>
          <li>Resume preparation and review.</li>
          <li>LinkedIn profile guidance.</li>
          <li>GitHub portfolio development.</li>
          <li>Technical interview preparation.</li>
          <li>Mock interviews.</li>
          <li>Career planning.</li>
          <li>Job search strategies.</li>
          <li>Professional communication guidance.</li>
          <li>Project presentation preparation.</li>
          <li>Access to curated job opportunities.</li>
        </ul>
        <p>The specific services included in each program will be disclosed before enrollment.</p>
      </> },
      { title: "3. No employment guarantee", body: <>
        <p>Enrollment in or completion of a Redwood program does not guarantee employment, an internship, an interview, a promotion or a particular salary.</p>
        <p>Hiring decisions are made independently by employers.</p>
        <p>Any separate employment guarantee must be expressly documented and supported by clear eligibility requirements and conditions.</p>
      </> },
      { title: "4. Individual responsibility", body: <>
        <p>Professional outcomes may depend on:</p>
        <ul>
          <li>Previous education and experience.</li>
          <li>Technical competence.</li>
          <li>Learning participation.</li>
          <li>Portfolio quality.</li>
          <li>Interview performance.</li>
          <li>Communication skills.</li>
          <li>Geographic location.</li>
          <li>Work authorization.</li>
          <li>Job search activity.</li>
          <li>Market conditions.</li>
        </ul>
        <p>Students remain responsible for applying to opportunities, preparing for interviews and making their own professional decisions.</p>
      </> },
      { title: "5. Job boards and external opportunities", body: <>
        <p>Redwood may provide access to curated job listings and external career resources.</p>
        <p>Job listings may originate from independent employers or third-party platforms.</p>
        <p>Redwood does not control external recruitment decisions, application requirements, compensation or the continued availability of listed positions.</p>
        <p>Students should independently verify opportunities before applying.</p>
      </> },
      { title: "6. Employer relationships", body: <>
        <p>References to companies, industry sectors or technology organizations do not necessarily indicate a recruitment partnership, sponsorship, endorsement or formal affiliation.</p>
        <p>Any stated hiring partnership or employer relationship must be accurate and independently verified.</p>
      </> },
      { title: "7. Salary and employment information", body: <>
        <p>Redwood may publish salary ranges, occupational trends, hiring information and technology market research for educational and informational purposes.</p>
        <p>Such information may be derived from third-party sources and may change over time.</p>
        <p>Published salary figures are not promises of individual earnings.</p>
        <p>Market information should identify relevant sources, locations, dates and appropriate limitations.</p>
      </> },
      { title: "8. Student outcomes and testimonials", body: <>
        <p>Testimonials, graduate experiences and individual achievements represent specific circumstances.</p>
        <p>They should not be interpreted as typical or guaranteed outcomes unless supported by reliable evidence.</p>
        <p>Any published employment statistics must be based on verifiable information and accompanied by appropriate methodological disclosures.</p>
      </> },
      { title: "9. Professional qualifications", body: <>
        <p>Redwood programs are designed to develop practical technology skills.</p>
        <p>Completion does not automatically confer a university degree, government accreditation, professional license or eligibility for regulated employment.</p>
      </> },
      { title: "10. International employment", body: <>
        <p>Students pursuing international opportunities are responsible for understanding applicable visa, immigration, work authorization and employment requirements.</p>
        <p>Redwood does not provide immigration guarantees or legal immigration services.</p>
      </> },
      { title: "11. Changes to career services", body: <>
        <p>Career development resources may evolve in response to technology trends, employment conditions and educational requirements.</p>
        <p>Changes must not improperly reduce services already included in a student's enrollment agreement.</p>
      </> },
      { title: "12. Contact information", body: <>
        <Contacts fields={[["Career development inquiries","careerEmail"],["General support","supportEmail"]]} />
      </> },
    ],
  },
};
