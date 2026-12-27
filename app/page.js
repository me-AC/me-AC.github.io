import { profile, results, experience, projects, skills, education, awards } from "./resume";
import ThemeToggle from "./theme-toggle";

const sections = ["Experience", "Projects", "Skills", "Education", "Contact"];

function Section({ title, children }) {
  const id = title.toLowerCase();
  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      {children}
    </section>
  );
}

function Entry({ title, org, stack, link, dates, intro, work }) {
  return (
    <article>
      <header>
        <h3>{title}</h3>
        <span className="dates">{dates}</span>
      </header>
      {org && <p className="meta">{org}</p>}
      {stack && <p className="meta">{stack}</p>}
      {intro && <p className="lead">{intro}</p>}
      {work && (
        <dl className="work">
          {work.map(([name, text]) => (
            <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      )}
      {link && <p className="more"><a href={link.href}>{link.label}</a></p>}
    </article>
  );
}

export default function Page() {
  return (
    <>
      <nav aria-label="Sections">
        <div className="wrap">
          <div className="tabs">
            {sections.map((s) => <a key={s} href={`#${s.toLowerCase()}`}>{s}</a>)}
          </div>
          <ThemeToggle />
        </div>
      </nav>

      <main className="wrap">
        <div className="intro">
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <pre aria-hidden="true"><code>
            <b>public class</b>{" AbhinavChaudhary\n    "}
            <b>extends</b>{" SoftwareEngineer\n    "}
            <b>implements</b>{" SpringBoot, Messaging"}
          </code></pre>
          <p>{profile.summary}</p>
          <p className="links">
            <a href={profile.resume}>Resume (PDF)</a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </p>
        </div>

        <Section title="Experience">
          <table className="results">
            <caption>Performance work at TO THE NEW</caption>
            <thead>
              <tr><th scope="col">Operation</th><th scope="col">Before</th><th scope="col">After</th><th scope="col">Change made</th></tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.what}>
                  <th scope="row">{r.what}</th>
                  <td className="num">{r.before}</td>
                  <td className="num after">{r.after}</td>
                  <td className="how">{r.how}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {experience.map((e) => <Entry key={e.org} {...e} />)}
        </Section>

        <Section title="Projects">
          {projects.map((p) => <Entry key={p.title} {...p} />)}
        </Section>

        <Section title="Skills">
          <dl className="skills">
            {skills.map(([group, items]) => (
              <div key={group}><dt>{group}</dt><dd>{items}</dd></div>
            ))}
          </dl>
        </Section>

        <Section title="Education">
          <Entry {...education} />
          <h3>Certifications and awards</h3>
          <ul>
            {awards.map((a) => (
              <li key={a.title}>
                {a.href ? <a href={a.href}>{a.title}</a> : a.title}
                {a.detail && <span className="meta">, {a.detail}</span>}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Contact">
          <p>Email is the best way to reach me: <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        </Section>
      </main>
    </>
  );
}
