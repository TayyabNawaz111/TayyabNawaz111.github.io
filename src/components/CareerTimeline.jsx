import { education } from "../data/profile.js";
import experience, { period } from "../data/experience.js";

/** "2025-05" as a decimal year: the first instant of that month. */
function toYear(ym) {
  const [y, m] = ym.split("-").map(Number);
  return y + (m - 1) / 12;
}

/**
 * Education and jobs drawn to scale on one time axis. Labels sit to the left of
 * each bar, which works because the jobs all fall in the later part of the axis.
 */
export default function CareerTimeline() {
  const today = new Date();
  const now = today.getFullYear() + (today.getMonth() + 1) / 12;
  const first = education.startYear;
  const last = Math.ceil(now);
  const pct = (year) => ((year - first) / (last - first)) * 100;
  const years = Array.from({ length: last - first }, (_, i) => first + i);

  return (
    <div className="relative mt-12 sm:mt-14">
      {/* Year columns */}
      <div aria-hidden="true" className="absolute inset-0 flex">
        {years.map((y) => (
          <div key={y} className="flex-1 border-l border-line pl-2 text-[15px] leading-none text-muted">
            {y}
          </div>
        ))}
      </div>

      <ol aria-label="Career timeline, newest first" className="relative space-y-2 pt-8">
        {experience.map((job, i) => {
          const start = pct(toYear(job.start));
          const end = pct(job.end ? toYear(job.end) + 1 / 12 : now);
          return (
            <li key={job.id}>
              <a href={`#${job.id}`} className="group relative block h-12">
                <span
                  className="absolute inset-y-0 flex flex-col justify-center bg-ground/90 pr-3 text-right text-[15px] leading-tight sm:text-base sm:leading-tight"
                  style={{ right: `${100 - start}%` }}
                >
                  <span className="font-semibold transition-colors group-hover:text-apricot">
                    {job.company}
                  </span>
                  <span className="text-muted">
                    <span className="hidden sm:inline">{job.role}, </span>
                    {period(job)}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-1 origin-left animate-grow rounded-md transition-colors ${
                    job.end ? "bg-apricot/70 group-hover:bg-apricot" : "bg-apricot"
                  }`}
                  style={{
                    left: `${start}%`,
                    width: `${end - start}%`,
                    animationDelay: `${(experience.length - i) * 120}ms`,
                  }}
                />
              </a>
            </li>
          );
        })}

        {/* Only the years are known, so the ends fade instead of claiming a month. */}
        <li>
          <a href="#education" className="group relative block h-12">
            <span
              aria-hidden="true"
              className="absolute inset-y-1 origin-left animate-grow bg-[#2B5450] transition-colors [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)] group-hover:bg-[#37675F]"
              style={{ left: 0, width: `${pct(education.endYear + 1)}%` }}
            />
            <span className="relative flex h-full flex-col justify-center pl-3 text-[15px] leading-tight sm:pl-24 sm:text-base sm:leading-tight">
              <span className="font-semibold text-mint">{education.degree}</span>
              <span className="text-muted">
                {education.school}, {education.startYear} to {education.endYear}
              </span>
            </span>
          </a>
        </li>
      </ol>
    </div>
  );
}
