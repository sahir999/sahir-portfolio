import { PfIcon } from "@/components/portfolio/PfIcon";
import { Reveal } from "@/components/portfolio/Reveal";
import { SpotlightCard } from "@/components/portfolio/SpotlightCard";
import { featuredProject, otherProjects } from "@/resources/portfolio";

const projects = [
  {
    title: featuredProject.name,
    kind: featuredProject.kind,
    year: featuredProject.year,
    summary: featuredProject.summary,
    tags: ["React Native", "TypeScript", "Firebase", "Redux Toolkit"],
    href: featuredProject.caseStudy,
  },
  ...otherProjects,
];

export function WorkProjects() {
  return (
    <div className="pf-proj-grid" style={{ marginTop: 0 }}>
      {projects.map((p, i) => (
        <Reveal key={p.title} delay={i * 90}>
          <SpotlightCard href={p.href} className="pf-proj" style={{ height: "100%" }}>
            <div className="pf-proj-top">
              <span className="year">{p.year}</span>
              <span className="arrow">
                <PfIcon name="arrowUpRight" size={18} />
              </span>
            </div>
            <h3>{p.title}</h3>
            <div className="kind">{p.kind}</div>
            <p>{p.summary}</p>
            <div className="pf-tags">
              {p.tags.map((t) => (
                <span className="pf-chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  );
}
