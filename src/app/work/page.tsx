import { Meta, Schema } from "@once-ui-system/core";
import { baseURL, person, work } from "@/resources";
import { WorkProjects } from "@/components/work/WorkProjects";

export async function generateMetadata() {
  return Meta.generate({
    title: work.title,
    description: work.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(work.title)}`,
    path: work.path,
    alternates: [{ hrefLang: "x-default", href: new URL(work.path, baseURL).toString() }],
  });
}

export default function Work() {
  return (
    <div className="pf-container">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={work.path}
        title={work.title}
        description={work.description}
        image={`/api/og/generate?title=${encodeURIComponent(work.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}/`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <div className="pf-section-head">
        <span className="pf-eyebrow">Projects</span>
        <h1 className="pf-h2">Things I&apos;ve built.</h1>
        <p className="pf-lead">
          Mobile apps and web platforms, from event apps used by tens of thousands of attendees to
          AI-powered products.
        </p>
      </div>
      <WorkProjects />
    </div>
  );
}
