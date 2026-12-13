import { experience, projects, skills, links } from "./content";

const Section = ({ id, title, children }) => (
  <section id={id} className="border-t border-line py-14">
    <h2 className="mb-8 text-sm font-semibold uppercase tracking-widest text-accent">{title}</h2>
    {children}
  </section>
);

const Tags = ({ items }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((t) => (
      <li key={t} className="rounded-full border border-line px-3 py-1 text-sm">{t}</li>
    ))}
  </ul>
);

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      <nav className="flex flex-wrap justify-between gap-3 py-6 text-sm">
        <a href="#top" className="font-semibold">Chua Shi Hong</a>
        <div className="flex gap-5 text-muted">
          <a href="#experience" className="hover:text-accent">Experience</a>
          <a href="#projects" className="hover:text-accent">Projects</a>
          <a href="#skills" className="hover:text-accent">Skills</a>
          <a href="#contact" className="hover:text-accent">Contact</a>
        </div>
      </nav>

      <header id="top" className="py-16">
        <img src="/profilepic2.webp" alt="Chua Shi Hong" width="96" height="96" className="mb-6 h-24 w-24 rounded-full object-cover" />
        <h1 className="text-4xl font-bold sm:text-5xl">Software Engineer</h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          I build internal web applications, workflow automation and AWS-based services at Lucence in Singapore,
          with earlier database engineering at TP-Link. NUS Computer Science, Honours Distinction.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
          <a href={links.resume} className="rounded-md bg-accent px-4 py-2 text-bg">Resume</a>
          <a href={links.github} className="rounded-md border border-line px-4 py-2">GitHub</a>
          <a href={links.linkedin} className="rounded-md border border-line px-4 py-2">LinkedIn</a>
        </div>
      </header>

      <main>
        <Section id="experience" title="Experience">
          <ol className="space-y-10">
            {experience.map((job) => (
              <li key={job.org}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">{job.role} · {job.org}</h3>
                  <span className="text-sm text-muted">{job.time}</span>
                </div>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
                  {job.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <div className="space-y-5">
            {projects.map((p) => (
              <article key={p.name} className="flex flex-col gap-4 rounded-lg border border-line p-5 sm:flex-row">
                {p.image && <img src={p.image} alt="" className="h-24 w-24 shrink-0 rounded-md object-contain" />}
                <div>
                  <h3 className="text-lg font-semibold">
                    {p.url ? <a href={p.url} className="hover:text-accent">{p.name} ↗</a> : p.name}
                    <span className="ml-2 text-sm font-normal text-muted">{p.time}</span>
                  </h3>
                  <p className="mb-3 mt-1 text-muted">{p.text}</p>
                  <Tags items={p.tags} />
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-5">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="gap-4 sm:flex">
                <dt className="mb-2 w-40 shrink-0 font-semibold">{group}</dt>
                <dd><Tags items={items} /></dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact">
          <form action="https://getform.io/f/paqgkvya" method="POST" className="max-w-md space-y-4">
            <input name="name" required placeholder="Your name" aria-label="Your name" className="field" />
            <input name="email" type="email" required placeholder="Your email" aria-label="Your email" className="field" />
            <textarea name="message" rows="4" required placeholder="Your message" aria-label="Your message" className="field" />
            <button type="submit" className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-bg">Send message</button>
          </form>
        </Section>
      </main>

      <footer className="border-t border-line py-8 text-sm text-muted">© {new Date().getFullYear()} Chua Shi Hong</footer>
    </div>
  );
}
