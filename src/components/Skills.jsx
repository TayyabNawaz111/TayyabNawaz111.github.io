import { skills } from "../data/profile.js";

export default function Skills() {
  return (
    <section id="skills" className="section-pad bg-raised">
      <div className="container-page">
        <h2 className="section-title">Skills</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {skills.map((group) => (
            <div key={group.title}>
              <h3 className="text-lg font-semibold leading-snug text-apricot">{group.title}</h3>
              <ul className="mt-2 space-y-1 leading-snug">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
