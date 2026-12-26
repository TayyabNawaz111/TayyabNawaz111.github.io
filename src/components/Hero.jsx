import { Github, Linkedin, Mail } from "lucide-react";
import { education, profile } from "../data/profile.js";
import experience from "../data/experience.js";
import { asset, profilePhoto } from "../lib/assets.js";
import Availability from "./Availability.jsx";
import CareerTimeline from "./CareerTimeline.jsx";
import ResumeLink from "./ResumeLink.jsx";

export default function Hero() {
  const current = experience.find((job) => !job.end);

  const facts = [
    current && { label: "Current role", value: current.role, detail: current.company },
    {
      label: "Education",
      value: education.degree,
      detail: `${education.school}, CGPA ${education.cgpa}`,
    },
    { label: "Core stack", value: profile.coreStack.join(", ") },
    { label: "Location", value: profile.location },
  ].filter(Boolean);

  return (
    <section id="home" className="pb-14 pt-10 sm:pt-14">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[1fr_21rem] lg:gap-16">
          <div>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              {profilePhoto && (
                <img
                  src={asset(profilePhoto)}
                  alt={`Portrait of ${profile.name}`}
                  className="h-auto w-40 shrink-0 rounded-2xl sm:w-44"
                />
              )}
              <div>
                <h1 className="text-[2.6rem] font-bold leading-none tracking-tight sm:text-6xl">
                  {profile.name}
                </h1>
                <p className="mt-4 font-display text-xl font-medium text-apricot sm:text-2xl">
                  {profile.title}
                </p>
                <Availability className="mt-2" />
              </div>
            </div>
            <p className="mt-5 max-w-[60ch] text-lg text-muted">{profile.summary}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <ResumeLink />
              <a href={`mailto:${profile.email}`} className="btn-secondary">
                <Mail size={18} aria-hidden="true" /> Email me
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary">
                <Linkedin size={18} aria-hidden="true" /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary">
                <Github size={18} aria-hidden="true" /> GitHub
              </a>
            </div>
          </div>

          <dl className="grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:border-l lg:border-line lg:pl-8">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[15px] text-muted">{f.label}</dt>
                <dd className="font-semibold leading-snug">
                  {f.value}
                  {f.detail && <span className="block font-normal text-muted">{f.detail}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <CareerTimeline />
      </div>
    </section>
  );
}
