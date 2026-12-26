import { useState } from "react";
import { ExternalLink, Github, Images, Lock } from "lucide-react";
import projects from "../data/projects.js";
import { profile } from "../data/profile.js";
import { asset, projectImages } from "../lib/assets.js";
import ProjectGallery from "./ProjectGallery.jsx";

const withImages = projects.map((p) => ({ ...p, images: projectImages(p.id) }));
const featured = withImages.filter((p) => p.featured);
const others = withImages.filter((p) => !p.featured);

export default function Projects() {
  const [open, setOpen] = useState(null);

  return (
    <section id="projects" className="section-pad">
      <div className="container-page">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="section-title">Projects</h2>
          <a href={profile.github} target="_blank" rel="noreferrer" className="link">
            See my GitHub profile
          </a>
        </div>

        <div className="mt-8 divide-y divide-line">
          {featured.map((p) => (
            <article
              key={p.id}
              className="grid gap-x-10 gap-y-4 py-8 first:pt-0 md:grid-cols-[17rem_1fr]"
            >
              <div>
                <h3 className="text-2xl font-semibold leading-snug">{p.title}</h3>
                <p className="text-apricot">{p.subtitle}</p>
                <Cover project={p} onOpen={setOpen} />
              </div>
              <div className="max-w-[70ch]">
                <p>{p.description}</p>
                <ul className="points mt-3">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <BuiltWith project={p} />
                <Links project={p} onOpen={setOpen} />
              </div>
            </article>
          ))}
        </div>

        <h3 className="mt-6 text-2xl font-semibold">More projects</h3>
        <div className="mt-6 grid items-start gap-5 md:grid-cols-2">
          {others.map((p) => (
            <article key={p.id} className="flex flex-col rounded-xl bg-raised p-6">
              <h4 className="font-display text-xl font-semibold leading-snug">{p.title}</h4>
              <p className="mt-1 text-apricot">
                {p.role}, {p.year}
              </p>
              <Cover project={p} onOpen={setOpen} />
              <p className="mt-3">{p.description}</p>
              <details className="mt-3">
                <summary className="cursor-pointer font-semibold marker:text-apricot hover:text-apricot">
                  Key features
                </summary>
                <ul className="points mt-2 text-muted">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </details>
              <div className="mt-auto">
                <BuiltWith project={p} />
                <Links project={p} onOpen={setOpen} />
              </div>
            </article>
          ))}
        </div>
      </div>

      {open && <ProjectGallery project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function BuiltWith({ project }) {
  return (
    <p className="mt-4 text-muted">
      <span className="font-semibold text-ink">Built with:</span> {project.technologies.join(", ")}
    </p>
  );
}

function Cover({ project, onOpen }) {
  const cover = project.images[0];
  if (!cover) return null;
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`View ${project.title} screenshots`}
      className="mt-4 block w-full overflow-hidden rounded-lg border border-line transition-colors hover:border-apricot"
    >
      <img src={asset(cover.src)} alt="" loading="lazy" className="aspect-video w-full object-cover object-top" />
    </button>
  );
}

/** Lets links in projects.js work with or without "https://". */
const url = (link) => (/^https?:\/\//.test(link) ? link : `https://${link}`);

function Links({ project, onOpen }) {
  const { live, github, note, images } = project;
  if (!live && !github && !note && images.length === 0) return null;
  const size = "!px-4 !py-2.5 text-base";
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3">
      {live && (
        <a href={url(live)} target="_blank" rel="noreferrer" className={`btn-primary ${size}`}>
          <ExternalLink size={17} aria-hidden="true" /> View live
          <span className="sr-only">{project.title}</span>
        </a>
      )}
      {github && (
        <a href={url(github)} target="_blank" rel="noreferrer" className={`btn-secondary ${size}`}>
          <Github size={17} aria-hidden="true" /> GitHub repo
          <span className="sr-only">for {project.title}</span>
        </a>
      )}
      {images.length > 0 && (
        <button type="button" onClick={() => onOpen(project)} className={`btn-secondary ${size}`}>
          <Images size={17} aria-hidden="true" /> Screenshots
          <span className="sr-only">of {project.title}</span>
        </button>
      )}
      {note && (
        <p className="inline-flex items-center gap-2 text-muted">
          {/private/i.test(note) && <Lock size={16} aria-hidden="true" />} {note}
        </p>
      )}
    </div>
  );
}
