import Image from "next/image";
import Link from "next/link";
import { PhoneComposition } from "@/components/phone-composition";
import type { Project } from "@/data/projects";

export function ProjectFeature({
  project,
  index,
  reversed,
}: {
  project: Project;
  index: number;
  reversed: boolean;
}) {
  return (
    <article
      className={`feature theme-${project.slug}${reversed ? " feature--reversed" : ""}`}
      aria-labelledby={`projet-${project.slug}`}
    >
      <div className="shell feature__inner">
        <div className="feature__copy">
          <p className="feature__index mono">
            {String(index + 1).padStart(2, "0")} / {project.category}
          </p>
          <h3 id={`projet-${project.slug}`} className="feature__name">
            {project.logo && (
              <Image src={project.logo} alt="" width={64} height={64} className="feature__logo" />
            )}
            {project.name}
          </h3>
          <p className="feature__summary">{project.summary}</p>
          <p className="feature__role mono">
            {project.role} · {project.technologies.join(", ")}
          </p>
          <div className="feature__links">
            {project.caseStudy && (
              <Link className="button button--accent" href={`/projects/${project.slug}`}>
                Lire l’étude de cas →
              </Link>
            )}
            {project.links.website && (
              <a className="text-link" href={project.links.website} target="_blank" rel="noreferrer">
                Ouvrir {project.name} ↗
              </a>
            )}
            {project.links.source && (
              <a className="text-link" href={project.links.source} target="_blank" rel="noreferrer">
                Code sur GitHub ↗
              </a>
            )}
          </div>
        </div>

        {project.highlight && (
          <div className="feature__numbers">
            <p className="feature__big">
              <strong>{project.highlight.value}</strong>
              <span>{project.highlight.label}</span>
            </p>
            <ul className="feature__facts">
              {project.appStoreAchievement && (
                <li>
                  <b>{project.appStoreAchievement.value}</b> {project.appStoreAchievement.label}
                </li>
              )}
              {project.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
              <li>{project.platforms.join(" · ")}</li>
            </ul>
          </div>
        )}

        <div className="feature__visual">
          <PhoneComposition slug={project.slug} preload={index === 0} />
        </div>
      </div>
    </article>
  );
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="project-row" aria-labelledby={`projet-${project.slug}`}>
      <p className="project-row__period mono">{project.period}</p>
      <div className="project-row__main">
        <h3 id={`projet-${project.slug}`}>{project.name}</h3>
        <p className="project-row__category">{project.category}</p>
        <p className="project-row__summary">{project.summary}</p>
      </div>
      <div className="project-row__side">
        <ul className="mono">
          <li>{project.role}</li>
          {project.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
          <li>{project.technologies.join(", ")}</li>
        </ul>
        {project.links.source && (
          <a className="text-link" href={project.links.source} target="_blank" rel="noreferrer">
            Code sur GitHub ↗
          </a>
        )}
      </div>
    </article>
  );
}
