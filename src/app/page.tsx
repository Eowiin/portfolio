import { ProjectFeature, ProjectRow } from "@/components/project-feature";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/json-ld";
import { education, experiences, languages, skills } from "@/data/profile";
import { projects, songspot } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { personJsonLd } from "@/data/structured-data";

const featured = projects.filter((project) => project.caseStudy);
const others = projects.filter((project) => !project.caseStudy);
const marqueeItems = ["Django", "Laravel", "Flutter", "Angular", "PostgreSQL", "Rust", "C++", "Docker"];

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <p className="section-label mono">
      <span>{number}</span>
      {children}
    </p>
  );
}

export default function Home() {
  const externalLinks = siteConfig.contactLinks.filter(
    (link) => link.href !== null && link.label !== "Email",
  );

  return (
    <div id="top" className="home-page">
      <JsonLd data={personJsonLd} />
      <SiteHeader />
      <main id="contenu">
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero__inner">
            <p className="hero__meta mono">
              {siteConfig.role} · Web &amp; mobile · {siteConfig.location}
            </p>
            <h1 id="hero-title" className="hero__name">
              <span>Ethan</span>{" "}
              <span>Saux</span>
            </h1>
            <p className="hero__intro">
              Diplômé d’Epitech, je travaille surtout côté backend&nbsp;: SaaS
              B2B, outils d’infrastructure et applications mobiles grand public.
            </p>
            <a className="hero__proof" href="#projets">
              <strong>{songspot.highlight?.value}</strong>
              <span>
                {songspot.highlight?.label} sur Songspot, le blind test que
                j’ai créé et que je maintiens seul →
              </span>
            </a>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[0, 1].map((copy) => (
              <p key={copy}>
                {marqueeItems.concat(marqueeItems).map((item, index) => (
                  <span key={`${item}-${index}`}>{item}</span>
                ))}
              </p>
            ))}
          </div>
        </div>

        <section className="projects" id="projets" aria-labelledby="projects-title">
          <div className="shell projects__heading">
            <SectionLabel number="01">Projets</SectionLabel>
            <h2 id="projects-title">Des applications en ligne, utilisées tous les jours.</h2>
          </div>
          {featured.map((project, index) => (
            <ProjectFeature
              project={project}
              index={index}
              reversed={index % 2 === 1}
              key={project.slug}
            />
          ))}
          {others.length > 0 && (
            <div className="shell projects__others">
              <p className="projects__others-title mono">Aussi</p>
              {others.map((project) => (
                <ProjectRow project={project} key={project.slug} />
              ))}
            </div>
          )}
        </section>

        {experiences.length > 0 && (
          <section className="career" id="parcours" aria-labelledby="career-title">
            <div className="shell career__inner">
              <div className="career__aside">
                <SectionLabel number="02">Parcours</SectionLabel>
                <h2 id="career-title">Expériences</h2>
                {siteConfig.cv && (
                  <a className="button button--ink" href={siteConfig.cv} target="_blank" rel="noreferrer">
                    Télécharger le CV ↓
                  </a>
                )}
                {siteConfig.cvEn && (
                  <a className="text-link mono" href={siteConfig.cvEn} target="_blank" rel="noreferrer" hrefLang="en">
                    English resume ↓
                  </a>
                )}
              </div>
              <ol className="timeline">
                {experiences.map((job) => (
                  <li className="timeline__item" key={`${job.company}-${job.start}`}>
                    <p className="timeline__period mono">
                      {job.start} – {job.end ?? "aujourd’hui"}
                    </p>
                    <div className="timeline__body">
                      <h3>
                        {job.company}
                        {job.kind && <span className="timeline__kind mono">{job.kind}</span>}
                      </h3>
                      <p className="timeline__role">
                        {job.role}
                        {job.context && <span> · {job.context}</span>}
                      </p>
                      {job.path && <p className="timeline__path mono">{job.path}</p>}
                      <ul className="timeline__highlights">
                        {job.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                      {job.stack.length > 0 && (
                        <p className="timeline__stack mono">{job.stack.join(" / ")}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {education.length > 0 && (
              <div className="shell education">
                <h2 className="education__title mono">Formation</h2>
                <ul className="education__list">
                  {education.map((item) => (
                    <li key={item.school}>
                      <p className="education__period mono">{item.period}</p>
                      <h3>{item.school}</h3>
                      <p>
                        {item.title}
                        {item.place && <> · {item.place}</>}
                      </p>
                      {item.note && <p className="education__note">{item.note}</p>}
                    </li>
                  ))}
                  {languages.length > 0 && (
                    <li className="education__languages">
                      <p className="education__period mono">Langues</p>
                      {languages.map((language) => (
                        <p key={language}>{language}</p>
                      ))}
                    </li>
                  )}
                </ul>
              </div>
            )}
          </section>
        )}

        {skills.length > 0 && (
          <section className="skills" id="competences" aria-labelledby="skills-title">
            <div className="shell">
              <div className="skills__heading">
                <SectionLabel number="03">Stack</SectionLabel>
                <h2 id="skills-title">Compétences</h2>
                <p className="skills__intro">
                  Ce que j’ai utilisé en entreprise ou sur des projets publiés.
                </p>
              </div>
              <dl className="skills__list">
                {skills.map((group) => (
                  <div className="skills__row" key={group.domain}>
                    <dt className="mono">{group.domain}</dt>
                    <dd className="skills__items">{group.items.join(" / ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="shell contact__inner">
            <SectionLabel number="04">Contact</SectionLabel>
            <h2 id="contact-title">Une question, un projet, une opportunité&nbsp;? Écrivez-moi.</h2>
            <a className="contact__email" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            <ul className="contact__links">
              {externalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href ?? undefined} target="_blank" rel="noreferrer">
                    {link.label} ↗
                  </a>
                </li>
              ))}
              {siteConfig.cv && (
                <li>
                  <a href={siteConfig.cv} target="_blank" rel="noreferrer">
                    CV (PDF) ↓
                  </a>
                </li>
              )}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
