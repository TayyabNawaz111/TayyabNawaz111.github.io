import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "../data/profile.js";
import Availability from "./Availability.jsx";
import ResumeLink from "./ResumeLink.jsx";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is on screen as selectable text.
    }
  }

  return (
    <footer id="contact" className="bg-raised pb-10 pt-16 sm:pt-20">
      <div className="container-page">
        <h2 className="section-title">Contact</h2>
        <Availability className="mt-3 text-lg" />
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={`mailto:${profile.email}`}
            className="link break-all font-display text-2xl font-semibold sm:text-4xl"
          >
            {profile.email}
          </a>
          <button type="button" onClick={copyEmail} className="btn-secondary !px-4">
            {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
        </div>

        <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-lg">
          <li>
            <a href={`tel:${profile.phone.replaceAll(" ", "")}`} className="link">
              {profile.phone}
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer" className="link">
              GitHub
            </a>
          </li>
          <li>
            <ResumeLink />
          </li>
        </ul>

        <p className="mt-14 text-[15px] text-muted">
          © {new Date().getFullYear()} {profile.name}, {profile.location}
        </p>
      </div>
    </footer>
  );
}
