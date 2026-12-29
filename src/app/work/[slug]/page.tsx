import { notFound } from "next/navigation";
import { getPosts } from "@/utils/utils";
import {
  Meta,
  Schema,
} from "@once-ui-system/core";
import { baseURL, about, person, work } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { ScrollToHash, CustomMDX } from "@/components";
import { Metadata } from "next";
import Link from "next/link";
import { PfIcon } from "@/components/portfolio/PfIcon";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "work", "projects"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = getPosts(["src", "app", "work", "projects"]);
  let post = posts.find((post) => post.slug === slugPath);

  if (!post) return {};

  return Meta.generate({
    title: post.metadata.title,
    description: post.metadata.summary,
    baseURL: baseURL,
    image: post.metadata.image || `/api/og/generate?title=${post.metadata.title}`,
    path: `${work.path}/${post.slug}`,
    alternates: [
      {
        hrefLang: "x-default",
        href: new URL(`${work.path}/${post.slug}`, baseURL).toString(),
      },
    ],
  });
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  let post = getPosts(["src", "app", "work", "projects"]).find((post) => post.slug === slugPath);

  if (!post) {
    notFound();
  }

  const projectLink =
    typeof post.metadata.link === "string" &&
    post.metadata.link.startsWith("https://") &&
    !post.metadata.link.includes("example.com")
      ? post.metadata.link
      : undefined;
  const projectMark = post.metadata.title.split(" — ")[0];
  const projectRole = post.metadata.team?.[0]?.role;

  return (
    <section className="pf-case-study">
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        path={`${work.path}/${post.slug}`}
        title={post.metadata.title}
        description={post.metadata.summary}
        datePublished={post.metadata.publishedAt}
        dateModified={post.metadata.publishedAt}
        image={
          post.metadata.image || `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`
        }
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <div className="pf-case-breadcrumb">
        <Link href="/work" className="pf-case-back">
          <PfIcon name="arrowRight" size={16} /> All projects
        </Link>
        <span>PROJECT CASE STUDY</span>
      </div>

      <header className="pf-case-hero">
        <div className="pf-case-intro">
          <span className="pf-eyebrow">Project case study</span>
          <h1>{post.metadata.title}</h1>
          <p>{post.metadata.summary}</p>
          <div className="pf-case-actions">
            {projectLink && (
              <a href={projectLink} target="_blank" rel="noopener noreferrer" className="pf-btn pf-btn-primary">
                Visit project <PfIcon name="arrowUpRight" size={17} />
              </a>
            )}
            {post.metadata.team?.[0]?.linkedIn && (
              <a
                href={post.metadata.team[0].linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-case-profile-link"
              >
                {post.metadata.team[0].name} on LinkedIn <PfIcon name="arrowUpRight" size={15} />
              </a>
            )}
          </div>
        </div>
        <div className="pf-case-art" aria-hidden="true">
          <span className="pf-case-art-label">PROJECT SNAPSHOT</span>
          <strong>{projectMark}</strong>
          <span className="pf-case-art-orbit pf-case-art-orbit-one" />
          <span className="pf-case-art-orbit pf-case-art-orbit-two" />
          <span className="pf-case-art-footer">{projectRole || "Project case study"}</span>
        </div>
      </header>

      <div className="pf-case-facts">
        <div>
          <span>MY ROLE</span>
          <strong>{projectRole || "Project contributor"}</strong>
        </div>
        <div>
          <span>PUBLISHED</span>
          <strong>{formatDate(post.metadata.publishedAt)}</strong>
        </div>
        <div>
          <span>CONTRIBUTOR</span>
          {post.metadata.team?.[0]?.linkedIn ? (
            <a href={post.metadata.team[0].linkedIn} target="_blank" rel="noopener noreferrer">
              {post.metadata.team[0].name} <PfIcon name="arrowUpRight" size={14} />
            </a>
          ) : (
            <strong>{post.metadata.team?.[0]?.name || person.name}</strong>
          )}
        </div>
      </div>

      <article className="pf-case-article">
        <div className="pf-case-article-label">
          <span>THE WORK</span>
          <span>DETAILS &amp; CONTRIBUTIONS</span>
        </div>
        <CustomMDX source={post.content} />
      </article>

      <footer className="pf-case-footer">
        <p>Want to explore another project?</p>
        <Link href="/work" className="pf-case-back-link">
          Browse all projects <PfIcon name="arrowRight" size={16} />
        </Link>
      </footer>
      <ScrollToHash />
    </section>
  );
}
