import { Award } from "lucide-react";
import experience, { period } from "../data/experience.js";
import { asset, jobCertificates } from "../lib/assets.js";

export default function Experience() {
  return (
    <section id="experience" className="section-pad bg-raised">
      <div className="container-page">
        <h2 className="section-title">Experience</h2>

        <div className="mt-8 divide-y divide-line">
          {experience.map((job) => (
            <article
              key={job.id}
              id={job.id}
              className="grid gap-x-10 gap-y-4 py-8 first:pt-0 last:pb-0 md:grid-cols-[17rem_1fr]"
            >
              <div>
                <h3 className="text-xl font-semibold leading-snug">{job.role}</h3>
                <p className="font-semibold text-apricot">{job.company}</p>
                {job.team && <p className="text-muted">{job.team}</p>}
                <p className="text-muted">{period(job)}</p>
              </div>
              <div className="max-w-[70ch]">
                <ul className="points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="mt-4 text-muted">
                  <span className="font-semibold text-ink">Used:</span> {job.stack.join(", ")}
                </p>
                <Certificates job={job} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certificates({ job }) {
  const files = jobCertificates(job.id);
  if (files.length === 0) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {files.map((f) => (
        <a
          key={f.src}
          href={asset(f.src)}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary !px-4 !py-2.5 text-base"
        >
          <Award size={17} aria-hidden="true" />
          {files.length === 1 ? "View certificate" : f.label}
          <span className="sr-only">from {job.company}</span>
        </a>
      ))}
    </div>
  );
}
