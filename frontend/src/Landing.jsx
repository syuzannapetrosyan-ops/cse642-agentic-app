import { content as c } from "./content.js";

function External({ href, className, children }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export default function Landing() {
  return (
    <div className="landing">
      <header className="wrap">
        <nav aria-label="Main">
          <a className="brand" href="/">
            {c.name}<span>, {c.credentials}</span>
          </a>
          <div className="nav-links">
            {c.nav.map((n) => (
              <a key={n.href} href={n.href}>{n.label}</a>
            ))}
            <a href="/ask">{c.assistantLabel}</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero wrap">
          <p className="role">{c.role}</p>
          <h1>{c.headline}</h1>
          <p className="intro">{c.intro}</p>
          <div className="actions">
            <External className="btn" href={c.contact.href}>{c.contact.label}</External>
            <a className="btn btn-quiet" href={c.secondary.href}>{c.secondary.label}</a>
          </div>
        </section>

        <section className="impact" aria-label="Impact">
          <ul className="wrap">
            {c.impact.map((i) => (
              <li key={i.figure}>
                <strong>{i.figure}</strong>
                <span>{i.note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap" id="services">
          <h2>{c.services.title}</h2>
          <div className="cards">
            {c.services.items.map((s) => (
              <article className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.note}</p>
              </article>
            ))}
          </div>
          <div className="audiences">
            <h3>{c.audiences.title}</h3>
            <ul>
              {c.audiences.items.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </section>

        <section className="wrap" id="experience">
          <h2>{c.engagement.title}</h2>
          <div className="engagement">
            <h3>{c.engagement.role}</h3>
            <p className="org">{c.engagement.org}</p>
            <p className="arrangement">{c.engagement.arrangement}</p>
            <p>{c.engagement.note}</p>
          </div>

          <h2>{c.experience.title}</h2>
          {c.experience.items.map((e) => (
            <article className="job" key={e.org}>
              <p className="dates">{e.dates}</p>
              <div>
                <h3>{e.org}</h3>
                <p className="org">{e.role}</p>
                <p>{e.note}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="project" id="project">
          <div className="wrap">
            <h2>{c.project.title}</h2>
            <div className="project-body">
              <h3>{c.project.name}</h3>
              <div>
                <p>{c.project.note}</p>
                <External className="btn btn-light" href={c.project.link.href}>{c.project.link.label}</External>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap" id="about">
          <h2>{c.about.title}</h2>
          <p className="philosophy">{c.about.philosophy}</p>
          <dl>
            {c.about.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="wrap closing">
        <h2>{c.closing.title}</h2>
        <p>{c.closing.note}</p>
        <External className="btn" href={c.contact.href}>{c.contact.label}</External>
      </footer>
    </div>
  );
}
