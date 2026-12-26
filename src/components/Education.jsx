import { activities, education, securityStudy } from "../data/profile.js";

export default function Education() {
  return (
    <section id="education" className="section-pad">
      <div className="container-page grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="section-title">Education</h2>
          <h3 className="mt-6 text-xl font-semibold leading-snug">{education.fullDegree}</h3>
          <p className="font-semibold text-mint">{education.school}</p>
          <p className="text-muted">
            {education.startYear} to {education.endYear}, CGPA {education.cgpa}
          </p>

          <h3 className="mt-10 text-xl font-semibold">Activities</h3>
          <ul className="points mt-2">
            {activities.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="section-title">Learning security</h2>
          <p className="mt-6">I study security in my own time. These are the topics I am working on.</p>
          <dl className="mt-4 divide-y divide-line">
            {securityStudy.map((s) => (
              <div key={s.title} className="py-3">
                <dt className="font-semibold">{s.title}</dt>
                <dd className="text-muted">{s.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
