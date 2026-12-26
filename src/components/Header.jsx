import ResumeLink from "./ResumeLink.jsx";

const LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

/** Always visible, so the resume is one click away from anywhere on the page. */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ground">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 md:h-16 md:flex-nowrap">
        <a href="#home" className="py-3 font-display text-lg font-semibold">
          Tayyab Nawaz
        </a>

        <nav
          aria-label="Sections"
          className="order-last -mx-1 w-[calc(100%+0.5rem)] pb-2 md:order-none md:mx-0 md:ml-auto md:w-auto md:pb-0"
        >
          <ul className="flex justify-between md:gap-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block px-1 py-2 text-[15px] text-muted transition-colors hover:text-apricot md:px-3 md:text-base"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ResumeLink className="btn-primary !px-4 !py-2.5 text-[15px]">Resume</ResumeLink>
      </div>
    </header>
  );
}
